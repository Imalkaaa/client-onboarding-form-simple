import { z } from 'zod';

export const onboardingSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(80, 'Full name must be at most 80 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Full name can only contain letters, spaces, apostrophes, or hyphens'),
  email: z.string().email('Invalid email address').min(1, 'Email is required'),
  companyName: z
    .string()
    .min(2, 'Company name must be at least 2 characters')
    .max(100, 'Company name must be at most 100 characters'),
  services: z
    .array(z.enum(['UI/UX', 'Branding', 'Web Dev', 'Mobile App']))
    .min(1, 'Select at least one service'),
  budgetUsd: z
    .number()
    .int('Budget must be an integer')
    .min(100, 'Budget must be at least 100')
    .max(1000000, 'Budget must be at most 1,000,000')
    .optional(),
  projectStartDate: z
    .date()
    .refine((date) => date >= new Date(new Date().setHours(0, 0, 0, 0)), {
      message: 'Project start date must be today or later',
    }),
  acceptTerms: z.boolean().refine((val) => val === true, 'You must accept the terms'),
});

export type OnboardingFormData = z.infer<typeof onboardingSchema>;