'use client';

import { useState, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';

import { signupSchema, type SignupInput } from '../schemas';
import { signupAction, signInWithGoogleAction } from '../actions';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

import { AnimatedFormContainer, AnimatedFormItem } from './animated-form';
import { AuthFormError, InlineFieldError } from './auth-form-error';
import { GoogleButton } from './google-button';
import { SubmitButton } from './submit-button';
import { PasswordStrength } from './password-strength';

export function SignupForm() {
  const [isPending, startTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, touchedFields },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    mode: 'onTouched',
  });

  const passwordValue = useWatch({ control, name: 'password' });

  const onSubmit = (data: SignupInput) => {
    setServerError(null);
    startTransition(async () => {
      const formData = new FormData();
      formData.append('email', data.email);
      formData.append('password', data.password);
      formData.append('confirmPassword', data.confirmPassword);

      const result = await signupAction(formData);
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
          <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
          <p className="text-sm text-muted-foreground">Start building your CareerStack portfolio</p>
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
              <span className="bg-background px-2 text-muted-foreground">Or continue with email</span>
            </div>
          </div>
        </AnimatedFormItem>

        <AnimatedFormItem>
          <AuthFormError error={serverError}>
            {serverError?.includes('already exists') && (
              <Link href="/login" className="font-bold underline ml-1">Log in here.</Link>
            )}
          </AuthFormError>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2 group">
              <Label htmlFor="email" className="group-focus-within:text-blue-600 transition-colors">
                Email
              </Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="you@example.com" 
                className="focus-visible:ring-blue-600 focus-visible:border-blue-600 transition-colors"
                {...register('email')} 
              />
              {touchedFields.email && <InlineFieldError error={errors.email?.message} />}
            </div>
            
            <div className="space-y-2 group">
              <Label htmlFor="password" className="group-focus-within:text-blue-600 transition-colors">
                Password
              </Label>
              <Input 
                id="password" 
                type="password" 
                className="focus-visible:ring-blue-600 focus-visible:border-blue-600 transition-colors"
                {...register('password')} 
              />
              <PasswordStrength password={passwordValue} />
              {touchedFields.password && <InlineFieldError error={errors.password?.message} />}
            </div>

            <div className="space-y-2 group">
              <Label htmlFor="confirmPassword" className="group-focus-within:text-blue-600 transition-colors">
                Confirm Password
              </Label>
              <Input 
                id="confirmPassword" 
                type="password" 
                className="focus-visible:ring-blue-600 focus-visible:border-blue-600 transition-colors"
                {...register('confirmPassword')} 
              />
              {touchedFields.confirmPassword && <InlineFieldError error={errors.confirmPassword?.message} />}
            </div>

            <SubmitButton 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700" 
              isPending={isPending}
              isSuccess={isSuccess}
            >
              Sign Up
            </SubmitButton>
          </form>
        </AnimatedFormItem>

        <AnimatedFormItem className="text-center text-sm">
          <p className="text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-blue-600 hover:underline">
              Log in
            </Link>
          </p>
        </AnimatedFormItem>
      </div>
    </AnimatedFormContainer>
  );
}
