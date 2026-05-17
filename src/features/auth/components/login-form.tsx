'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';

import { loginSchema, type LoginInput } from '../schemas';
import { loginAction, signInWithGoogleAction } from '../actions';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

import { AnimatedFormContainer, AnimatedFormItem } from './animated-form';
import { AuthFormError, InlineFieldError } from './auth-form-error';
import { GoogleButton } from './google-button';
import { SubmitButton } from './submit-button';

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
  });

  const onSubmit = (data: LoginInput) => {
    setServerError(null);

    startTransition(async () => {
      const formData = new FormData();

      formData.append('email', data.email);
      formData.append('password', data.password);

      const result = await loginAction(formData);

      if (result?.error) {
        setServerError(result.error);
      } else {
        setIsSuccess(true);
      }
    });
  };

  return (
    <AnimatedFormContainer className="w-full">
      <div className="space-y-6">
        <AnimatedFormItem className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back
          </h1>

          <p className="text-sm text-muted-foreground">
            Log in to your CareerStack account
          </p>
        </AnimatedFormItem>

        <AnimatedFormItem>
          <GoogleButton action={signInWithGoogleAction} />
        </AnimatedFormItem>

        <AnimatedFormItem>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator />
            </div>

            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with email
              </span>
            </div>
          </div>
        </AnimatedFormItem>

        <AnimatedFormItem>
          <AuthFormError error={serverError} />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <div className="space-y-2 group">
              <Label
                htmlFor="email"
                className="group-focus-within:text-blue-600 transition-colors"
              >
                Email
              </Label>

              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="focus-visible:ring-blue-600 focus-visible:border-blue-600 transition-colors"
                {...register('email')}
              />

              {touchedFields.email && (
                <InlineFieldError error={errors.email?.message} />
              )}
            </div>

            <div className="space-y-2 group">
              <Label
                htmlFor="password"
                className="group-focus-within:text-blue-600 transition-colors"
              >
                Password
              </Label>

              <Input
                id="password"
                type="password"
                className="focus-visible:ring-blue-600 focus-visible:border-blue-600 transition-colors"
                {...register('password')}
              />

              {touchedFields.password && (
                <InlineFieldError error={errors.password?.message} />
              )}
            </div>

            <SubmitButton
              className="w-full bg-blue-600 hover:bg-blue-700"
              isPending={isPending}
              isSuccess={isSuccess}
            >
              Log In
            </SubmitButton>
          </form>
        </AnimatedFormItem>

        <AnimatedFormItem className="text-center text-sm">
          <p className="text-muted-foreground">
            Don't have an account?{' '}
            <Link
              href="/signup"
              className="font-medium text-blue-600 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </AnimatedFormItem>
      </div>
    </AnimatedFormContainer>
  );
}