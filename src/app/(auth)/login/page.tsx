import { LoginForm } from '@/features/auth/components/login-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Log In - CareerStack',
};

export default function LoginPage() {
  return <LoginForm />;
}
