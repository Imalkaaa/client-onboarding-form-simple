import OnboardingForm from '@/components/OnboardingForm';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-2xl mb-4">Client Onboarding Form</h1>
      <OnboardingForm />
    </main>
  );
}