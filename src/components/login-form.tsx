
"use client";

import { useEffect, useState, useActionState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import { RefreshCw, LogIn, Loader2 } from "lucide-react";
import { handleLogin, getCaptchaImage } from "@/lib/actions";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "./ui/skeleton";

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
  const [captchaImage, setCaptchaImage] = useState<string | null>(null);
  const [captchaText, setCaptchaText] = useState<string | null>(null);
  const [isCaptchaLoading, setIsCaptchaLoading] = useState(true);

  const fetchCaptcha = async () => {
    setIsCaptchaLoading(true);
    const { success, image, text } = await getCaptchaImage();
    if (success && image && text) {
      setCaptchaImage(image);
      setCaptchaText(text);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not load CAPTCHA. Please refresh.",
      });
    }
    setIsCaptchaLoading(false);
  };

  useEffect(() => {
    fetchCaptcha();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state?.message) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: state.message,
      });
      // Refresh captcha on failed login
      fetchCaptcha();
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Login</CardTitle>
        <CardDescription>
          Use `role@ram.com` and `password` to log in.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="user@ram.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select name="role" defaultValue="student">
              <SelectTrigger id="role">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="teacher">Teacher</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="education-department">
                  Education Department
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="captcha">CAPTCHA</Label>
            <div className="flex items-center gap-2 rounded-md border border-input p-2">
              <div className="relative h-12 w-40 flex-shrink-0">
                {isCaptchaLoading ? (
                  <Skeleton className="h-full w-full" />
                ) : (
                  captchaImage && (
                    <Image
                      src={captchaImage}
                      alt="CAPTCHA image"
                      layout="fill"
                      objectFit="contain"
                    />
                  )
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={fetchCaptcha}
                disabled={isCaptchaLoading}
                aria-label="Refresh CAPTCHA"
              >
                <RefreshCw className={`h-4 w-4 ${isCaptchaLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
            <Input
              id="captcha"
              name="captcha"
              type="text"
              placeholder="Enter the answer"
              className="font-code"
              required
            />
            {captchaText && (
              <input type="hidden" name="captchaText" value={captchaText} />
            )}
          </div>

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
