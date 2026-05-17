'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, type ProfileInput } from '../schemas';
import { updateProfileAction, checkUsernameAvailability } from '../actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ProfileFormProps {
  initialData: any;
  userEmail?: string;
}

export function ProfileForm({ initialData, userEmail }: ProfileFormProps) {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);
  
  const [isCheckingUsername, setIsCheckingUsername] = React.useState(false);
  const [usernameAvailable, setUsernameAvailable] = React.useState<boolean | null>(null);
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      display_name: initialData?.display_name || '',
      username: initialData?.username || '',
      bio: initialData?.bio || '',
    },
  });

  const username = watch('username');

  React.useEffect(() => {
    if (!username || username.length < 3) {
      setUsernameAvailable(null);
      return;
    }

    // Don't check if it's their current username
    if (username === initialData?.username) {
      setUsernameAvailable(true);
      return;
    }

    const checkAvailability = async () => {
      setIsCheckingUsername(true);
      try {
        const available = await checkUsernameAvailability(username);
        setUsernameAvailable(available);
      } catch (e) {
        setUsernameAvailable(null);
      } finally {
        setIsCheckingUsername(false);
      }
    };

    const timeoutId = setTimeout(checkAvailability, 500);
    return () => clearTimeout(timeoutId);
  }, [username, initialData?.username]);

  const onSubmit = async (data: ProfileInput) => {
    setError(null);
    setSuccess(false);
    
    if (usernameAvailable === false) {
      setError('Username is already taken');
      return;
    }

    const formData = new FormData();
    formData.append('display_name', data.display_name);
    formData.append('username', data.username);
    formData.append('bio', data.bio || '');

    const result = await updateProfileAction(formData);

    if (result.error) {
      setError(result.error);
    } else if (result.success) {
      setSuccess(true);
      router.refresh();
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-xl">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Email</Label>
          <Input value={userEmail} disabled className="bg-muted/50 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">Your email address is managed in account settings.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="display_name">Display Name</Label>
          <Input
            id="display_name"
            placeholder="Jane Doe"
            aria-invalid={!!errors.display_name}
            {...register('display_name')}
          />
          {errors.display_name && (
            <p className="text-sm text-destructive">{errors.display_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <div className="relative">
            <Input
              id="username"
              placeholder="jane_doe"
              aria-invalid={!!errors.username || usernameAvailable === false}
              {...register('username')}
              className="pr-10"
            />
            <div className="absolute right-3 top-2 flex items-center">
              {isCheckingUsername ? (
                <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
              ) : usernameAvailable === true ? (
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              ) : usernameAvailable === false ? (
                <XCircle className="w-4 h-4 text-destructive" />
              ) : null}
            </div>
          </div>
          {errors.username ? (
            <p className="text-sm text-destructive">{errors.username.message}</p>
          ) : usernameAvailable === false ? (
            <p className="text-sm text-destructive">Username is already taken.</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              This is your public URL namespace.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            placeholder="Tell us a little bit about yourself"
            aria-invalid={!!errors.bio}
            {...register('bio')}
          />
          {errors.bio && (
            <p className="text-sm text-destructive">{errors.bio.message}</p>
          )}
          <p className="text-xs text-muted-foreground text-right">
            {(watch('bio') || '').length} / 200
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 bg-green-500/10 text-green-600 rounded-md text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Profile updated successfully.
        </div>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Saving...
          </>
        ) : (
          'Save Profile'
        )}
      </Button>
    </form>
  );
}
