
"use server";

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
});

export async function handleLogin(prevState: any, formData: FormData) {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: "Invalid form data.",
    };
  }
  
  const { email, password, role } = validatedFields.data;

  // In a real app, you'd validate email and password against a database.
  if (email !== `${role}@ram.com` || password !== "password") {
      return {
        message: "Invalid email or password.",
      };
  }

  redirect(`/${role}`);
}
