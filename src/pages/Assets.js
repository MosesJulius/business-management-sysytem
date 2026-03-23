// src/pages/Assets.jsx
import React, { useState } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import AssetForm from '../components/assets/AssetForm.js';

const Assets = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  // Removed react-query usage; use local placeholders
  const assets = { data: [] };
  const isLoading = false;

  const columns = [
    { key: 'assetNumber', header: 'Asset #' },
    { key: 'name', header: 'Name' },
    { key: 'categoryName', header: 'Category' },
    { 
      key: 'purchaseCost', 
      header: 'Purchase Cost',
      render: (asset) => `$${asset.purchaseCost?.toFixed(2)}`
    },
    { 
      key: 'currentValue', 
      header: 'Current Value',
      render: (asset) => `$${asset.currentValue?.toFixed(2)}`
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (asset) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          asset.status === 'active' 
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {asset.status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Assets</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage company fixed assets and depreciation
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Add Asset
        </button>
      </div>

      <DataTable
        columns={columns}
        data={assets?.data || []}
        isLoading={isLoading}
        actions={false}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Add New Asset"
      >
        <AssetForm
          onSuccess={() => {
            // Close form and rely on parent/page to refresh if needed
            setIsFormOpen(false);
          }}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>
    </div>
  );
}
export default Assets;