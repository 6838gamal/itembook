'use client';

import Link from 'next/link';
import { ArrowLeft, User, KeyRound, Building, Car } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { getDictionary } from '@/lib/dictionary';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="24px"
    height="24px"
  >
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    />
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.655-3.449-11.127-8.168l-6.571,4.819C9.656,39.663,16.318,44,24,44z"
d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.012,35.254,44,30.028,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
);

// We are using a mock dictionary here as this is a client component.
const t = {
    backToHome: "Back to Home",
    orContinueWith: "Or continue with",
    emailLabel: "Email",
    passwordLabel: "Password",
    login: {
        tab: "Login",
        title: "Login",
        description: "Select your role and enter your credentials to login.",
        google: "Login with Google",
        forgotPassword: "Forgot your password?",
        button: "Login"
    },
    signup: {
        tab: "Sign Up",
        title: "Sign Up",
        description: "Enter your information to create an account",
        google: "Sign up with Google",
        nameLabel: "Name",
        roleLabel: "I am a...",
        roles: {
            buyer: "Buyer",
            seller: "Seller",
            driver: "Driver"
        },
        button: "Create Account"
    }
}


export default function AuthPage({ params }: { params: { lang: string }}) {
    const { lang } = React.use(params);
    const router = useRouter();
    const [signupRole, setSignupRole] = useState('buyer');
    const [loginRole, setLoginRole] = useState('buyer');

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        redirectToDashboard(signupRole);
    }

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        redirectToDashboard(loginRole);
    }

    const redirectToDashboard = (role: string) => {
        let path = '';
        switch (role) {
            case 'buyer':
                path = '/dashboard';
                break;
            case 'seller':
                path = '/seller/dashboard';
                break;
            case 'driver':
                path = '/driver/dashboard';
                break;
            default:
                path = '/dashboard';
        }
        router.push(`/${lang}${path}`);
    }


  return (
    <div className="relative flex items-center justify-center min-h-screen bg-background p-4">
      <Button asChild variant="outline" className="absolute top-4 left-4">
        <Link href={`/${lang}`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t.backToHome}
        </Link>
      </Button>
      <Tabs defaultValue="login" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">{t.login.tab}</TabsTrigger>
          <TabsTrigger value="signup">{t.signup.tab}</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t.login.title}</CardTitle>
              <CardDescription>
                {t.login.description}
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
               <div className="space-y-2">
                <Label>{t.signup.roleLabel}</Label>
                <RadioGroup value={loginRole} onValueChange={setLoginRole} className="grid grid-cols-3 gap-4">
                  <div>
                    <RadioGroupItem value="buyer" id="login-buyer" className="peer sr-only" />
                    <Label htmlFor="login-buyer" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                      <User className="mb-2"/>
                      {t.signup.roles.buyer}
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="seller" id="login-seller" className="peer sr-only" />
                     <Label htmlFor="login-seller" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                      <Building className="mb-2"/>
                      {t.signup.roles.seller}
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="driver" id="login-driver" className="peer sr-only" />
                    <Label htmlFor="login-driver" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                      <Car className="mb-2"/>
                      {t.signup.roles.driver}
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t.emailLabel}</Label>
                <Input id="email" type="email" placeholder="m@example.com" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Label htmlFor="password">{t.passwordLabel}</Label>
                  <Link
                    href="#"
                    className="ml-auto inline-block text-sm underline"
                  >
                    {t.login.forgotPassword}
                  </Link>
                </div>
                <Input id="password" type="password" required/>
              </div>
              <Button type="submit" className="w-full">
                {t.login.button}
              </Button>
               <div className="relative mt-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    {t.orContinueWith}
                  </span>
                </div>
              </div>
               <Button variant="outline" className="w-full mt-4">
                <GoogleIcon className="mr-2 h-5 w-5" />
                {t.login.google}
              </Button>
            </CardContent>
            </form>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t.signup.title}</CardTitle>
              <CardDescription>
                {t.signup.description}
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSignup}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t.signup.nameLabel}</Label>
                <Input id="name" placeholder="Max Robinson" required/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email-signup">{t.emailLabel}</Label>
                <Input
                  id="email-signup"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-signup">{t.passwordLabel}</Label>
                <Input id="password-signup" type="password" required/>
              </div>
               <div className="space-y-2">
                <Label>{t.signup.roleLabel}</Label>
                <RadioGroup value={signupRole} onValueChange={setSignupRole} className="grid grid-cols-3 gap-4">
                  <div>
                    <RadioGroupItem value="buyer" id="buyer" className="peer sr-only" />
                    <Label htmlFor="buyer" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                      <User className="mb-2" />
                      {t.signup.roles.buyer}
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="seller" id="seller" className="peer sr-only" />
                     <Label htmlFor="seller" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                      <Building className="mb-2"/>
                      {t.signup.roles.seller}
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="driver" id="driver" className="peer sr-only" />
                    <Label htmlFor="driver" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                      <Car className="mb-2"/>
                      {t.signup.roles.driver}
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <Button type="submit" className="w-full">
                {t.signup.button}
              </Button>
               <div className="relative mt-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    {t.orContinueWith}
                  </span>
                </div>
              </div>
               <Button variant="outline" className="w-full mt-4">
                <GoogleIcon className="mr-2 h-5 w-5" />
                {t.signup.google}
              </Button>
            </CardContent>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
