import { internalFetch } from '@gitroom/helpers/utils/internal.fetch';
import { redirect } from 'next/navigation';
export const dynamic = 'force-dynamic';
import { Register } from '@gitroom/frontend/components/auth/register';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Stairkey Register',
  description: '',
};
export default async function Auth(params: {searchParams: Promise<{provider: string}>}) {
  if (process.env.DISABLE_REGISTRATION === 'true') {
    const canRegister = (
      await (await internalFetch('/auth/can-register')).json()
    ).register;
    if (!canRegister && !(await params?.searchParams)?.provider) {
      // Self-signup is off for Stairkey — send people straight to login
      // instead of showing a "Registration is disabled" interstitial.
      redirect('/auth/login');
    }
  }
  return <Register />;
}
