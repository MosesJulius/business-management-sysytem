import React, { useState } from 'react';
import DataTable from '../components/common/DataTable.js';
import ProductForm from '../components/inventory/ProductForm.js';
import Modal from '../components/common/Modal.js';

function Products() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  // Local products state (removed react-query and productService)
  const [products, setProducts] = useState({
    data: [
      {
        id: 1,
        sku: 'PRD-001',
        name: 'Sample Product A',
        categoryName: 'General',
        costPrice: 10.0,
        sellingPrice: 15.0,
        currentStock: 50,
        minStockLevel: 5,
        isActive: true,
      },
      {
        id: 2,
        sku: 'PRD-002',
        name: 'Sample Product B',
        categoryName: 'General',
        costPrice: 20.0,
        sellingPrice: 30.0,
        currentStock: 2,
        minStockLevel: 10,
        isActive: false,
      },
    ],
  });
  const isLoading = false;

  const columns = [
    { key: 'sku', header: 'SKU' },
    { key: 'name', header: 'Name' },
    {
      key: 'categoryName',
      header: 'Category',
      render: (product) => product.categoryName || '-',
    },
    {
      key: 'costPrice',
      header: 'Cost Price',
      render: (product) => `$${product.costPrice}`,
    },
    {
      key: 'sellingPrice',
      header: 'Selling Price',
      render: (product) => `$${product.sellingPrice}`,
    },
    {
      key: 'currentStock',
      header: 'Stock',
      render: (product) =>
        React.createElement(
          'span',
          {
            className:
              product.currentStock <= product.minStockLevel
                ? 'text-red-600 font-medium'
                : '',
          },
          product.currentStock
        ),
    },
    {
      key: 'isActive',
      header: 'Status',
      render: (product) =>
        React.createElement(
          'span',
          {
            className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              product.isActive
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`,
          },
          product.isActive ? 'Active' : 'Inactive'
        ),
    },
  ];

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDelete = (product) => {
    if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
      setProducts(prev => ({ data: prev.data.filter(p => p.id !== product.id) }));
      // If currently editing that product, close form
      if (editingProduct?.id === product.id) {
        setEditingProduct(null);
        setIsFormOpen(false);
      }
    }
  };

  const handleFormSuccess = () => {
    // Simple local refresh: close modal and clear editing state.
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  // ✅ React.createElement version (no JSX)
  return React.createElement(
    'div',
    { className: 'space-y-6' },
    // Header Section
    React.createElement(
      'div',
      { className: 'flex justify-between items-center' },
      React.createElement(
        'div',
        null,
        React.createElement(
          'h1',
          { className: 'text-2xl font-semibold text-gray-900' },
          'Products'
        ),
        React.createElement(
          'p',
          { className: 'mt-1 text-sm text-gray-600' },
          'Manage your product inventory'
        )
      ),
      React.createElement(
        'button',
        {
          onClick: () => setIsFormOpen(true),
          className:
            'bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700',
        },
        'Add Product'
      )
    ),

    // Data Table
    React.createElement(DataTable, {
      columns,
      data: products?.data || [],
      isLoading,
      onEdit: handleEdit,
      onDelete: handleDelete,
    }),

    // Modal and Product Form
    React.createElement(
      Modal,
      {
        isOpen: isFormOpen,
        onClose: () => {
          setIsFormOpen(false);
          setEditingProduct(null);
        },
        title: editingProduct ? 'Edit Product' : 'Add Product',
      },
      React.createElement(ProductForm, {
        product: editingProduct,
        onSuccess: handleFormSuccess,
        onCancel: () => {
          setIsFormOpen(false);
          setEditingProduct(null);
        },
      })
    )
  );
}

export default Products;
