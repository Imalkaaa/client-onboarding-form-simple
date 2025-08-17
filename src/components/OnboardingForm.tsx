'use client'; // Client component for forms

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { onboardingSchema, OnboardingFormData } from '@/lib/schemas';
import { useSearchParams } from 'next/navigation';

import { CheckCircle, AlertCircle } from 'lucide-react';

export default function OnboardingForm() {
  const searchParams = useSearchParams();
  const prefillServices = searchParams.get('service')?.split(',') || [];

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      services: prefillServices.filter((s): s is 'UI/UX' | 'Branding' | 'Web Dev' | 'Mobile App' =>
        ['UI/UX', 'Branding', 'Web Dev', 'Mobile App'].includes(s)
      ),
    },
  });

  const [success, setSuccess] = useState<OnboardingFormData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: OnboardingFormData) => {
    setError(null);
    setSuccess(null);

    try {
      // Format date only for API request
      const apiData = {
        ...data,
        projectStartDate: data.projectStartDate.toISOString().split('T')[0],
      };

      const response = await fetch(process.env.NEXT_PUBLIC_ONBOARD_URL!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(apiData),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      // Keep original data with Date for success state
      setSuccess(data);
      reset();
    } catch (err) {
      setError((err as Error).message || 'Network error occurred');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md space-y-6"
      aria-labelledby="form-title"
    >
      <h2 id="form-title" className="text-2xl font-semibold text-gray-800">
        Client Onboarding
      </h2>

      {/* Error/Success Messages */}
      {error && (
        <div
          className="flex items-center bg-red-50 p-3 rounded-md text-red-700 animate-fade-in"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}
      {success && (
        <div
          className="flex items-center bg-green-50 p-3 rounded-md text-green-700 animate-fade-in"
          role="alert"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          <div>
            <p className="font-medium">Success!</p>
            <pre className="text-sm mt-1">
              {JSON.stringify(
                {
                  ...success,
                  projectStartDate: success.projectStartDate.toISOString().split('T')[0],
                },
                null,
                2
              )}
            </pre>
          </div>
        </div>
      )}

      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
          Full Name
        </label>
        <input
          id="fullName"
          {...register('fullName')}
          className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          aria-invalid={!!errors.fullName}
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Company Name */}
      <div>
        <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">
          Company Name
        </label>
        <input
          id="companyName"
          {...register('companyName')}
          className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          aria-invalid={!!errors.companyName}
        />
        {errors.companyName && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.companyName.message}
          </p>
        )}
      </div>

      {/* Services */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Services Interested In</label>
        <Controller
          name="services"
          control={control}
          render={({ field }) => (
            <div className="mt-2 space-y-2">
              {['UI/UX', 'Branding', 'Web Dev', 'Mobile App'].map((service) => (
                <label key={service} className="flex items-center">
                  <input
                    type="checkbox"
                    value={service}
                    checked={field.value?.includes(service as any)}
                    onChange={(e) => {
                      const updated = e.target.checked
                        ? [...(field.value || []), service]
                        : (field.value || []).filter((s: string) => s !== service);
                      field.onChange(updated);
                    }}
                    className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
                    aria-describedby={errors.services ? `services-error` : undefined}
                  />
                  <span className="ml-2 text-gray-700">{service}</span>
                </label>
              ))}
            </div>
          )}
        />
        {errors.services && (
          <p id="services-error" className="mt-1 text-sm text-red-500" role="alert">
            {errors.services.message}
          </p>
        )}
      </div>

      {/* Budget */}
      <div>
        <label htmlFor="budgetUsd" className="block text-sm font-medium text-gray-700">
          Budget (USD)
        </label>
        <input
          id="budgetUsd"
          type="number"
          {...register('budgetUsd', { valueAsNumber: true })}
          className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          aria-invalid={!!errors.budgetUsd}
        />
        {errors.budgetUsd && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.budgetUsd.message}
          </p>
        )}
      </div>

      {/* Project Start Date */}
      <div>
        <label htmlFor="projectStartDate" className="block text-sm font-medium text-gray-700">
          Project Start Date
        </label>
        <Controller
          name="projectStartDate"
          control={control}
          render={({ field }) => (
            <input
              type="date"
              onChange={(e) => field.onChange(e.target.value ? new Date(e.target.value) : null)}
              value={field.value ? field.value.toISOString().split('T')[0] : ''}
              className="mt-1 block w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-invalid={!!errors.projectStartDate}
            />
          )}
        />
        {errors.projectStartDate && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.projectStartDate.message}
          </p>
        )}
      </div>

      {/* Accept Terms */}
      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            {...register('acceptTerms')}
            className="h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
            aria-describedby={errors.acceptTerms ? 'terms-error' : undefined}
          />
          <span className="ml-2 text-gray-700">Accept Terms</span>
        </label>
        {errors.acceptTerms && (
          <p id="terms-error" className="mt-1 text-sm text-red-500" role="alert">
            {errors.acceptTerms.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-blue-300 transition-colors"
      >
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}