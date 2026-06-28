import { useState } from "react";
import { EyeIcon, EyeOffIcon, GithubIcon, ChromeIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

function LoginForm() {
  const [show, setShow] = useState(false);
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle>Welcome back</CardTitle>
        <CardDescription>Sign in to your account to continue.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="login-email">Email</Label>
          <Input id="login-email" type="email" placeholder="you@example.com" defaultValue="alice@acme.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-pw">Password</Label>
            <button className="text-primary text-xs hover:underline">Forgot password?</button>
          </div>
          <div className="relative">
            <Input id="login-pw" type={show ? "text" : "password"} defaultValue="password123" className="pr-10" />
            <Button type="button" variant="ghost" size="icon" className="absolute top-0 right-0 size-9"
              onClick={() => setShow(v => !v)}>
              {show ? <EyeOffIcon /> : <EyeIcon />}
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="remember" />
          <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">Remember me for 30 days</Label>
        </div>
        <Button className="w-full">Sign in</Button>
        <div className="relative">
          <Separator />
          <span className="bg-card text-muted-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 text-xs">or continue with</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline"><GithubIcon />GitHub</Button>
          <Button variant="outline"><ChromeIcon />Google</Button>
        </div>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-muted-foreground text-sm">Don't have an account? <button className="text-primary hover:underline">Sign up</button></p>
      </CardFooter>
    </Card>
  );
}

function RegisterForm() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Enter your details to get started.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="r-first">First name</Label>
            <Input id="r-first" placeholder="Alice" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="r-last">Last name</Label>
            <Input id="r-last" placeholder="Morgan" />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="r-email">Email</Label>
          <Input id="r-email" type="email" placeholder="you@example.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="r-pw">Password</Label>
          <Input id="r-pw" type="password" placeholder="Min. 8 characters" />
          <div className="flex gap-1 mt-1">
            {["weak", "fair", "strong", ""].map((s, i) => (
              <div key={i} className={`h-1 flex-1 rounded-full ${i < 2 ? "bg-destructive" : i < 3 ? "bg-primary" : "bg-muted"}`} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="r-confirm">Confirm password</Label>
          <Input id="r-confirm" type="password" placeholder="Repeat password" />
        </div>
        <div className="flex items-start gap-2">
          <Checkbox id="r-terms" className="mt-0.5" />
          <Label htmlFor="r-terms" className="text-sm font-normal cursor-pointer leading-snug">
            I agree to the <button className="text-primary hover:underline">Terms of Service</button> and <button className="text-primary hover:underline">Privacy Policy</button>
          </Label>
        </div>
        <Button className="w-full">Create account</Button>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-muted-foreground text-sm">Already have an account? <button className="text-primary hover:underline">Sign in</button></p>
      </CardFooter>
    </Card>
  );
}

function ForgotForm() {
  const [sent, setSent] = useState(false);
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle>{sent ? "Check your email" : "Forgot password?"}</CardTitle>
        <CardDescription>
          {sent
            ? "We've sent a reset link to alice@acme.com. Check your inbox."
            : "Enter your email and we'll send you a reset link."}
        </CardDescription>
      </CardHeader>
      {!sent ? (
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fp-email">Email</Label>
            <Input id="fp-email" type="email" placeholder="you@example.com" />
          </div>
          <Button className="w-full" onClick={() => setSent(true)}>Send reset link</Button>
        </CardContent>
      ) : (
        <CardContent className="flex flex-col gap-3">
          <Badge variant="default" className="w-fit mx-auto">Link sent ✓</Badge>
          <Button variant="outline" className="w-full mt-2" onClick={() => setSent(false)}>
            Resend email
          </Button>
        </CardContent>
      )}
      <CardFooter className="justify-center">
        <button className="text-primary text-sm hover:underline">← Back to login</button>
      </CardFooter>
    </Card>
  );
}

function VerifyForm() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle>Verify your email</CardTitle>
        <CardDescription>We sent a 6-digit code to alice@acme.com</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex justify-center gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Input key={i} maxLength={1} className="w-10 text-center px-0" defaultValue={i < 3 ? String(i + 1) : ""} />
          ))}
        </div>
        <Button className="w-full">Verify email</Button>
        <p className="text-muted-foreground text-center text-sm">
          Didn't receive it? <button className="text-primary hover:underline">Resend code</button>
        </p>
      </CardContent>
    </Card>
  );
}

export function AuthDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Tabs defaultValue="login">
        <TabsList>
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="register">Register</TabsTrigger>
          <TabsTrigger value="forgot">Forgot Password</TabsTrigger>
          <TabsTrigger value="verify">Verify Email</TabsTrigger>
        </TabsList>
        <TabsContent value="login" className="mt-6 flex justify-center">
          <LoginForm />
        </TabsContent>
        <TabsContent value="register" className="mt-6 flex justify-center">
          <RegisterForm />
        </TabsContent>
        <TabsContent value="forgot" className="mt-6 flex justify-center">
          <ForgotForm />
        </TabsContent>
        <TabsContent value="verify" className="mt-6 flex justify-center">
          <VerifyForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
