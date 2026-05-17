import { SignupForm } from '@/features/auth/components/signup-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up - CareerStack',
};

export default function SignupPage() {
  return <SignupForm />;
}
