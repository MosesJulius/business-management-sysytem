// src/pages/Purchases.jsx
import React, { useState } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import PurchaseOrderForm from '../components/purchases/PurchaseOrderForm.js';

const Purchases = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [purchaseOrders, setPurchaseOrders] = useState({
    data: [
      {
        id: 1,
        poNumber: 'PO-001',
        supplierName: 'Office Supplies Co',
        orderDate: '2025-11-04',
        totalAmount: 1299.99,
        status: 'pending'
      },
      {
        id: 2,
        poNumber: 'PO-002',
        supplierName: 'Tech Hardware Ltd',
        orderDate: '2025-11-04',
        totalAmount: 2499.99,
        status: 'received'
      }
    ]
  });
  const [isLoading, setIsLoading] = useState(false);

  const columns = [
    { key: 'poNumber', header: 'PO Number' },
    { key: 'supplierName', header: 'Supplier' },
    { 
      key: 'orderDate', 
      header: 'Order Date',
      render: (po) => new Date(po.orderDate).toLocaleDateString()
    },
    { 
      key: 'totalAmount', 
      header: 'Total Amount',
      render: (po) => `$${po.totalAmount?.toFixed(2)}`
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (po) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          po.status === 'received' 
            ? 'bg-green-100 text-green-800'
            : po.status === 'partial'
            ? 'bg-yellow-100 text-yellow-800'
            : po.status === 'draft'
            ? 'bg-gray-100 text-gray-800'
            : 'bg-blue-100 text-blue-800'
        }`}>
          {po.status}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Purchase Orders</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage supplier purchases and orders
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          New Purchase Order
        </button>
      </div>

      <DataTable
        columns={columns}
        data={purchaseOrders?.data || []}
        isLoading={isLoading}
        actions={false}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="New Purchase Order"
      >
        <PurchaseOrderForm
          onSuccess={(newPurchaseOrder) => {
            setPurchaseOrders(prev => ({
              data: [...prev.data, {
                id: prev.data.length + 1,
                poNumber: `PO-${String(prev.data.length + 1).padStart(3, '0')}`,
                status: 'pending',
                orderDate: new Date().toISOString().split('T')[0],
                ...newPurchaseOrder
              }]
            }));
            setIsFormOpen(false);
          }}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>
    </div>
  );
}
export default Purchases;