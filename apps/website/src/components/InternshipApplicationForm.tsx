import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import config from '../util/apiConfig';

interface FormValues {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  collageName: string;
  courseYear: string;
  technologyInterested: string;
}

interface InternshipApplicationFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  showHeading?: boolean;
  compact?: boolean;
}

const inputClassName =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-[#1463ff] focus:ring-2 focus:ring-[#1463ff]/20';

const labelClassName = 'mb-2 block text-sm font-semibold text-slate-700';

const InternshipApplicationForm: React.FC<InternshipApplicationFormProps> = ({
  onSuccess,
  onCancel,
  showHeading = true,
  compact = false,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      fullName: '',
      emailAddress: '',
      phoneNumber: '',
      collageName: '',
      courseYear: '',
      technologyInterested: '',
    },
  });

  const mutation = useMutation({
    mutationKey: ['registerTrainee'],
    mutationFn: async (data: FormValues) => {
      const response = await fetch(`${config.apiBaseUrl}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          fullName: data.fullName,
          emailAddress: data.emailAddress,
          phoneNumber: data.phoneNumber,
          collageName: data.collageName,
          courseYear: data.courseYear,
          educationLevel: data.courseYear,
          internshipMode: 'Not specified',
          technologyInterested: data.technologyInterested,
          InternsTechnology: data.technologyInterested,
          coursesInterested: [data.technologyInterested],
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit application');
      }

      return result;
    },
    onSuccess: () => {
      toast.success('Your response has been shared with the team. We will contact you soon.');
      reset();
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Application submission failed.');
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {showHeading && (
        <div className="space-y-2 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Apply For Internship
          </p>
          <h2 className="text-3xl font-bold text-slate-900">Start your FosterAI application</h2>
          <p className="text-sm leading-6 text-slate-600">
            Share your basic details and preferred learning path. After approval, selected interns can complete the rest of their profile.
          </p>
        </div>
      )}

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        <div>
          <label className={labelClassName} htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            className={inputClassName}
            placeholder="Enter your full name"
            {...register('fullName', { required: 'Full name is required' })}
          />
          {errors.fullName && <p className="mt-2 text-xs text-red-500">{errors.fullName.message}</p>}
        </div>

        <div>
          <label className={labelClassName} htmlFor="emailAddress">Email Address</label>
          <input
            id="emailAddress"
            type="email"
            className={inputClassName}
            placeholder="Enter your email"
            {...register('emailAddress', {
              required: 'Email address is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.emailAddress && <p className="mt-2 text-xs text-red-500">{errors.emailAddress.message}</p>}
        </div>

        <div>
          <label className={labelClassName} htmlFor="phoneNumber">Mobile Number</label>
          <input
            id="phoneNumber"
            type="tel"
            className={inputClassName}
            placeholder="Enter your 10-digit phone number"
            {...register('phoneNumber', {
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Enter a valid 10-digit phone number',
              },
            })}
          />
          {errors.phoneNumber && <p className="mt-2 text-xs text-red-500">{errors.phoneNumber.message}</p>}
        </div>

        <div>
          <label className={labelClassName} htmlFor="collageName">College Name</label>
          <input
            id="collageName"
            className={inputClassName}
            placeholder="Enter your college name"
            {...register('collageName', { required: 'College name is required' })}
          />
          {errors.collageName && <p className="mt-2 text-xs text-red-500">{errors.collageName.message}</p>}
        </div>

        <div>
          <label className={labelClassName} htmlFor="courseYear">Course & Year</label>
          <input
            id="courseYear"
            className={inputClassName}
            placeholder="Example: B.Tech CSE - 3rd Year"
            {...register('courseYear', { required: 'Course & Year is required' })}
          />
          {errors.courseYear && <p className="mt-2 text-xs text-red-500">{errors.courseYear.message}</p>}
        </div>

        <div className={compact ? '' : 'md:col-span-2'}>
          <label className={labelClassName} htmlFor="technologyInterested">Technology Interested In</label>
          <select
            id="technologyInterested"
            className={inputClassName}
            defaultValue=""
            {...register('technologyInterested', { required: 'Please select a technology' })}
          >
            <option value="" disabled>Select technology</option>
            <option value="AI/ML">AI/ML</option>
            <option value="MERN Stack">MERN Stack</option>
            <option value="Data Analytics">Data Analytics</option>
            <option value="AWS DevOps">AWS DevOps</option>
          </select>
          {errors.technologyInterested && <p className="mt-2 text-xs text-red-500">{errors.technologyInterested.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="ai-btn-secondary"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={mutation.isPending}
          className="ai-btn-primary disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isPending ? 'Submitting...' : 'Submit Application'}
        </button>
      </div>
    </form>
  );
};

export default InternshipApplicationForm;
