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
});

export type GenerateAndValidateCaptchaInput = z.infer<typeof CaptchaInputSchema>;

const CaptchaOutputSchema = z.object({
  captchaImage: z.string().describe('A data URI containing the CAPTCHA image.'),
  isValid: z.boolean().describe('Whether the user input is a valid solution to the CAPTCHA.'),
});

export type GenerateAndValidateCaptchaOutput = z.infer<typeof CaptchaOutputSchema>;

export async function generateAndValidateCaptcha(input: GenerateAndValidateCaptchaInput): Promise<GenerateAndValidateCaptchaOutput> {
  return generateAndValidateCaptchaFlow(input);
}

const generateCaptchaPrompt = ai.definePrompt({
  name: 'generateCaptchaPrompt',
  prompt: `Generate a simple arithmetic expression suitable for use as a CAPTCHA.  Do not solve the expression.

  The expression should be easy for humans to solve but difficult for bots to guess.

  Examples:
  - what is six plus four?
  - what is 9 - 2?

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
    // Use eval() with EXTREME CAUTION.  Only use if you can guarantee the
    // 'captcha' string is a SIMPLE arithmetic expression, and nothing else.
    // NEVER pass unsanitized user input to eval().
    // Also, eval() is generally slow.  For production, you'd want a safer,
    // faster arithmetic expression parser and evaluator.
    const expectedAnswer = eval(input.captcha);
    const userAnswer = parseFloat(input.userAnswer);

    // Use a tolerance to account for floating point precision issues.
    const tolerance = 0.001;
    return Math.abs(expectedAnswer - userAnswer) < tolerance;
  } catch (e) {
    // If there's an error during evaluation, assume the CAPTCHA is invalid.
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

const generateCaptchaImagePrompt = ai.definePrompt({
  name: 'generateCaptchaImagePrompt',
  prompt: `Generate an image of the following text, suitable for use as a CAPTCHA:
  {{captchaText}}`, // Input comes from generateCaptchaPrompt
});

const generateAndValidateCaptchaFlow = ai.defineFlow({
  name: 'generateAndValidateCaptchaFlow',
  inputSchema: CaptchaInputSchema,
  outputSchema: CaptchaOutputSchema,
}, async (input) => {
  // 1. Generate the CAPTCHA text.
  const { output: captchaText } = await generateCaptchaPrompt({});

  // 2. Generate the CAPTCHA image.
  const { media } = await ai.generate({
    model: 'googleai/gemini-2.5-flash-image-preview',
    prompt: `Generate an image of the following text: ${captchaText}`,
    config: {
      responseModalities: ['IMAGE'],
    },
  });

  // 3. Validate the user's input.
  const { output: isValid } = await captchaValidationPrompt({
    captcha: captchaText!,
    userAnswer: input.userInput,
  });

  return {
    captchaImage: media!.url,
    isValid: !!isValid,
  };
});
