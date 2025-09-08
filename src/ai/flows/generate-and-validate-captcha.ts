'use server';
/**
 * @fileOverview CAPTCHA generation and validation flow.
 *
 * - generateAndValidateCaptcha - A function that generates and validates a CAPTCHA.
 * - GenerateAndValidateCaptchaInput - The input type for the generateAndValidateCaptcha function.
 * - GenerateAndValidateCaptchaOutput - The return type for the generateAndValidateCaptcha function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CaptchaInputSchema = z.object({
  userInput: z.string().describe('The user-provided solution to the CAPTCHA.'),
  captchaText: z.string().optional().describe('The CAPTCHA text to validate against. If not provided, a new CAPTCHA will be generated.'),
});

export type GenerateAndValidateCaptchaInput = z.infer<typeof CaptchaInputSchema>;

const CaptchaOutputSchema = z.object({
  captchaImage: z.string().describe('A data URI containing the CAPTCHA image.'),
  captchaText: z.string().describe('The generated CAPTCHA text.'),
  isValid: z.boolean().describe('Whether the user input is a valid solution to the CAPTCHA.'),
});

export type GenerateAndValidateCaptchaOutput = z.infer<typeof CaptchaOutputSchema>;

export async function generateAndValidateCaptcha(input: GenerateAndValidateCaptchaInput): Promise<GenerateAndValidateCaptchaOutput> {
  return generateAndValidateCaptchaFlow(input);
}

const generateCaptchaPrompt = ai.definePrompt({
  name: 'generateCaptchaPrompt',
  prompt: `Generate a simple arithmetic expression suitable for use as a CAPTCHA.  Do not solve the expression.

  The expression should be easy for humans to solve but difficult for bots to guess. It should only contain numbers and the operators +, -, *, /. It should not contain any words.

  Examples:
  - 6 + 4
  - 9 - 2
  - 8 * 3
  - 10 / 5

  Respond ONLY with the arithmetic expression itself.  No other words or explanation.`, // Keep it direct
});

const validateCaptchaTool = ai.defineTool({
  name: 'validateCaptcha',
  description: 'Validates whether the user-provided answer matches the solution to the CAPTCHA.',
  inputSchema: z.object({
    captcha: z.string().describe('The CAPTCHA arithmetic expression that was presented to the user.'),
    userAnswer: z.string().describe('The user-provided answer to the CAPTCHA.'),
  }),
  outputSchema: z.boolean(),
}, async (input) => {
    try {
        const sanitizedCaptcha = input.captcha.replace(/[^-()\d/*+.]/g, '');

        // Use a Function constructor for safer evaluation than eval()
        const calculate = new Function(`return ${sanitizedCaptcha}`);
        const expectedAnswer = calculate();
        const userAnswer = parseFloat(input.userAnswer);

        if (isNaN(userAnswer)) {
            return false;
        }

        const tolerance = 0.001;
        return Math.abs(expectedAnswer - userAnswer) < tolerance;
    } catch (e) {
        console.error('Error evaluating CAPTCHA:', e);
        return false;
    }
});

const captchaValidationPrompt = ai.definePrompt({
  name: 'captchaValidationPrompt',
  prompt: `You are a CAPTCHA validator.  You will determine if the user's answer is correct for the given CAPTCHA.

  Here is the CAPTCHA: {{{captcha}}}
  Here is the user's answer: {{{userAnswer}}}

  Use the validateCaptcha tool to check if the answer is correct.

  Return true if the user's answer is correct, and false otherwise.`,
  tools: [validateCaptchaTool],
});


const generateAndValidateCaptchaFlow = ai.defineFlow({
  name: 'generateAndValidateCaptchaFlow',
  inputSchema: CaptchaInputSchema,
  outputSchema: CaptchaOutputSchema,
}, async (input) => {
  // 1. Generate the CAPTCHA text, or use the one provided.
  const captchaToUse = input.captchaText ? input.captchaText : (await generateCaptchaPrompt({})).output;

  if (!captchaToUse) {
    throw new Error('Failed to generate CAPTCHA text.');
  }

  // 2. Generate the CAPTCHA image.
  const { media } = await ai.generate({
    model: 'googleai/gemini-2.5-flash-image-preview',
    prompt: `Generate an image of the following text, making it visually distorted and hard for a bot to read, but still legible for a human: ${captchaToUse}`,
    config: {
      responseModalities: ['IMAGE'],
    },
  });

  if (!media?.url) {
      throw new Error('Failed to generate CAPTCHA image.');
  }

  // 3. Validate the user's input if it was provided.
  let isValid = false;
  if (input.userInput && input.userInput.trim() !== "") {
    const validationResult = await captchaValidationPrompt({
      captcha: captchaToUse,
      userAnswer: input.userInput,
    });
    isValid = !!validationResult.output;
  }

  return {
    captchaImage: media.url,
    captchaText: captchaToUse,
    isValid: isValid,
  };
});
