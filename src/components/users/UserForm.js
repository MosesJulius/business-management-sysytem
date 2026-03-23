import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';

const UserForm = ({ onSuccess, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, watch, formState: { errors }, reset, setValue } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      roleId: '',
      phone: '',
      address: '',
      department: '',
      isActive: true
    }
  });

  const password = watch('password');
  const role = watch('roleId');
  const loginUrl = role ? `/login?role=${encodeURIComponent(role)}` : '/login';

  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const incomingRole = params.get('role');

  // If registration form is shown as standalone and incoming role provided, prefill role
  useEffect(() => {
    if (!onSuccess && incomingRole) {
      // set the default role value without overwriting other fields
      setValue('roleId', incomingRole);
    }
  }, [incomingRole]);

  const onSubmit = (data) => {
    setIsSubmitting(true);
    // Remove confirmPassword before submitting
    const { confirmPassword, ...registrationData } = data;
    
    // Simulate API call delay
    setTimeout(() => {
      // If parent provided onSuccess (embedded usage), call it; otherwise navigate to login
      if (typeof onSuccess === 'function') {
        onSuccess(registrationData);
      } else {
        // Navigate to login and include selected role if present
        navigate(loginUrl);
      }
      setIsSubmitting(false);
    }, 500);
  };

  // Determine if the form is rendered standalone (no parent handlers)
  const isStandalone = !onSuccess && !onCancel;

  const formElement = (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">First Name *</label>
          <input
            type="text"
            {...register('firstName', { 
              required: 'First name is required',
              pattern: { value: /^[A-Za-z]+$/, message: 'Please enter a valid name' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Last Name *</label>
          <input
            type="text"
            {...register('lastName', { 
              required: 'Last name is required',
              pattern: { value: /^[A-Za-z]+$/, message: 'Please enter a valid name' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Email *</label>
        <input
          type="email"
          {...register('email', { 
            required: 'Email is required',
            pattern: { 
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Please enter a valid email address'
            }
          })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Password *</label>
          <input
            type="password"
            {...register('password', { 
              required: 'Password is required',
              minLength: { value: 8, message: 'Password must be at least 8 characters' },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                message: 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'
              }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Confirm Password *</label>
          <input
            type="password"
            {...register('confirmPassword', { 
              required: 'Please confirm your password',
              validate: value => value === password || 'Passwords do not match'
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Role *</label>
          <select
            {...register('roleId', { required: 'Role is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select Role</option>
            <option value="admin">Administrator</option>
            <option value="manager">Manager</option>
            <option value="Cashier">Cashier</option>
            <option value="Accountant">Accountant</option>
          </select>
          {errors.roleId && <p className="text-red-500 text-sm mt-1">{errors.roleId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Phone *</label>
          <input
            type="tel"
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Please enter a valid 10-digit phone number'
              }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Address</label>
        <textarea
          {...register('address')}
          rows={3}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          placeholder="Enter your full address"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Department</label>
        <select
          {...register('department')}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="">Select Department</option>
          <option value="it">IT</option>
          <option value="hr">Human Resources</option>
          <option value="finance">Finance</option>
          <option value="operations">Operations</option>
          <option value="sales">Sales</option>
        </select>
      </div>

      <div className="flex justify-between items-center pt-4">
        <div className="text-sm">
          <span>Already have an account? </span>
          <a href={loginUrl} className="text-indigo-600 hover:text-indigo-700 font-medium">Login</a>
        </div>

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Registering...' : 'Register'}
          </button>
        </div>
      </div>
    </form>
  );

  if (isStandalone) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Create your account</h2>
            <p className="mt-2 text-center text-sm text-gray-600">Register to access the ERP system</p>
          </div>
          <div className="bg-white py-8 px-6 shadow rounded-lg">
            {formElement}
          </div>
        </div>
      </div>
    );
  }

  return formElement;
}
export default UserForm;