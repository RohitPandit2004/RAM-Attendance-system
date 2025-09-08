import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <h1 className="mb-8 text-center text-4xl font-bold font-headline text-primary">
          RAM
        </h1>
        <p className="mb-8 text-center text-muted-foreground">
          Real-time Attendance Monitoring
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
