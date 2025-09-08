
"use server";

import { generateAndValidateCaptcha } from "@/ai/flows/generate-and-validate-captcha";
import { z } from "zod";
import { redirect } from "next/navigation";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
  role: z.enum([
    "student",
    "teacher",
"admin",
    "education-department",
  ]),
  captcha: z.string().min(1, "CAPTCHA is required"),
});

export async function getCaptchaImage() {
  try {
    const { captchaImage } = await generateAndValidateCaptcha({ userInput: " " });
    return { success: true, image: captchaImage };
  } catch (error) {
    console.error("Error generating CAPTCHA:", error);
    return { success: false, image: null };
  }
}

export async function handleLogin(prevState: any, formData: FormData) {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: "Invalid form data.",
    };
  }
  
  const { email, password, role, captcha } = validatedFields.data;

  // In a real app, you'd validate email and password against a database.
  if (email !== `${role}@ram.com` || password !== "password") {
      return {
        message: "Invalid email or password.",
      };
  }

  try {
    const { isValid } = await generateAndValidateCaptcha({ userInput: captcha });

    if (!isValid) {
      return {
        message: "CAPTCHA validation failed. Please try again.",
      };
    }
  } catch (error) {
    console.error("Error during CAPTCHA validation", error);
    return { message: "An error occurred during CAPTCHA validation." };
  }

  redirect(`/${role}`);
}
