import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from 'react-query';
import { expenseService } from '../../services/api.js';

const ExpenseForm = ({ onSuccess, onCancel }) => {
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors } } = useForm();

  const mutation = useMutation(expenseService.create, {
    onSuccess: () => {
      queryClient.invalidateQueries('expenses');
      onSuccess();
    }
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Expense Date *</label>
          <input
            type="date"
            {...register('expenseDate', { required: 'Date is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.expenseDate && <p className="text-red-500 text-sm mt-1">{errors.expenseDate.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Category *</label>
          <select
            {...register('categoryId', { required: 'Category is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select Category</option>
            <option value="1">Office Supplies</option>
            <option value="2">Travel</option>
            <option value="3">Utilities</option>
            <option value="4">Marketing</option>
          </select>
          {errors.categoryId && <p className="text-red-500 text-sm mt-1">{errors.categoryId.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Amount *</label>
        <input
          type="number"
          step="0.01"
          {...register('amount', { 
            required: 'Amount is required',
            min: { value: 0, message: 'Must be positive' }
          })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
        {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description *</label>
        <input
          type="text"
          {...register('description', { required: 'Description is required' })}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Payment Method</label>
          <select
            {...register('paymentMethod')}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="cash">Cash</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="credit_card">Credit Card</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Reference Number</label>
          <input
            type="text"
            {...register('referenceNumber')}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={mutation.isLoading}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
        >
          {mutation.isLoading ? 'Recording...' : 'Record Expense'}
        </button>
      </div>
    </form>
  );
};
export default ExpenseForm;