import { LoginForm } from "@/components/login-form";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-primary to-accent p-4">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="flex items-center justify-center gap-4 mb-8">
            <Image src="https://i.postimg.cc/PqYtvH6M/upscalemedia-transformed.png" alt="RAM Logo" width={64} height={64} />
            <h1 className="text-center text-4xl font-bold font-headline text-primary-foreground">
              R . A . M
            </h1>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
