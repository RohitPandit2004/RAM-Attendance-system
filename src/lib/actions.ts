
"use server";

import { z } from "zod";
import { redirect } from "next/navigation";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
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
  
  const { username, password } = validatedFields.data;

  if (password !== "1234") {
    return {
      message: "Invalid password.",
    };
  }

  let role: string;
  switch (username) {
    case "stud001":
      role = "student";
      break;
    case "teach001":
      role = "teacher";
      break;
    case "admin001":
      role = "admin";
      break;
    case "edu001":
      role = "education-department";
      break;
    default:
      return {
        message: "Invalid username.",
      };
  }

  redirect(`/${role}`);
}
