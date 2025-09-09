
"use server";

import { z } from "zod";
import { redirect } from "next/navigation";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

const userCredentials: Record<string, { password: string; role: string }> = {
  stud001: { password: "1212", role: "student" },
  teach001: { password: "3434", role: "teacher" },
  admin001: { password: "5656", role: "admin" },
  edu001: { password: "7878", role: "education-department" },
};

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

  const user = userCredentials[username];

  if (!user) {
    return {
      message: "Invalid username.",
    };
  }

  if (user.password !== password) {
    return {
      message: "Invalid password.",
    };
  }

  redirect(`/${user.role}`);
}
