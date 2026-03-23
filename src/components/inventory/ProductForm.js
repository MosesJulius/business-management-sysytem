import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from 'react-query';
import { productService } from '../../services/api.js';

export default function ProductForm({ product, onSuccess, onCancel }) {
  const queryClient = useQueryClient();
  const isEditing = !!product;

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: product || {
      costPrice: 0,
      sellingPrice: 0,
      minStockLevel: 0,
      isActive: true
    }
  });

  const mutation = useMutation(
    isEditing 
      ? (data) => productService.update(product.id, data)
      : productService.create,
    {
      onSuccess: () => {
        queryClient.invalidateQueries('products');
        onSuccess();
      }
    }
  );

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">SKU *</label>
          <input
            type="text"
            {...register('sku', { required: 'SKU is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.sku && <p className="text-red-500 text-sm mt-1">{errors.sku.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Name *</label>
          <input
            type="text"
            {...register('name', { required: 'Name is required' })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          {...register('description')}
          rows={3}
          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Cost Price *</label>
          <input
            type="number"
            step="0.01"
            {...register('costPrice', { 
              required: 'Cost price is required',
              min: { value: 0, message: 'Must be positive' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.costPrice && <p className="text-red-500 text-sm mt-1">{errors.costPrice.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Selling Price *</label>
          <input
            type="number"
            step="0.01"
            {...register('sellingPrice', { 
              required: 'Selling price is required',
              min: { value: 0, message: 'Must be positive' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.sellingPrice && <p className="text-red-500 text-sm mt-1">{errors.sellingPrice.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Barcode</label>
          <input
            type="text"
            {...register('barcode')}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Min Stock Level *</label>
          <input
            type="number"
            {...register('minStockLevel', { 
              required: 'Min stock level is required',
              min: { value: 0, message: 'Must be positive' }
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
          {errors.minStockLevel && <p className="text-red-500 text-sm mt-1">{errors.minStockLevel.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Max Stock Level</label>
          <input
            type="number"
            {...register('maxStockLevel')}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      </div>

      {isEditing && (
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('isActive')}
              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="ml-2 text-sm text-gray-700">Active</span>
          </label>
        </div>
      )}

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
          {mutation.isLoading ? 'Saving...' : isEditing ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
} 