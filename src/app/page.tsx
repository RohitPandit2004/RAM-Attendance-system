import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent p-4">
      <div className="w-full max-w-md animate-fade-in-up">
        <h1 className="mb-8 text-center text-4xl font-bold font-headline text-primary-foreground">
          R . A . M
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}
