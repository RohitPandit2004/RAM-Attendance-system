
"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { LogIn, Loader2 } from "lucide-react";
import { handleLogin } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <LogIn />}
      Login
    </Button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(handleLogin, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card className="bg-card/20 backdrop-blur-sm border-white/20">
      <CardHeader>
        <CardTitle className="text-center text-3xl font-bold text-white">Login</CardTitle>
        <CardDescription className="text-center text-white/80">
            Enter your credentials to access your dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="font-bold text-white">Username</Label>
            <Input
              id="username"
              name="username"
              type="text"
              placeholder="e.g. stud001"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="font-bold text-white">Password</Label>
            <Input id="password" name="password" type="password" required />
          </div>
          
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
