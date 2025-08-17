import { onboardingSchema } from '@/lib/schemas';

describe('Onboarding Schema', () => {
  it('validates valid data', () => {
    const validData = {
      fullName: 'Ada Lovelace',
      email: 'ada@example.com',
      companyName: 'Analytical Engines Ltd',
      services: ['UI/UX', 'Web Dev'],
      budgetUsd: 50000,
      projectStartDate: new Date('2025-09-01'),
      acceptTerms: true,
    };
    expect(onboardingSchema.safeParse(validData).success).toBe(true);
  });

  it('invalidates missing required fields', () => {
    const invalidData = { fullName: '' };
    const result = onboardingSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    expect(result.error?.issues.length).toBeGreaterThan(0);
  });
});