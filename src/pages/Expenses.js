// src/pages/Expenses.jsx
import React, { useState, useCallback } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import ExpenseForm from '../components/expenses/ExpenseForm.js';

const Expenses = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [expenses, setExpenses] = useState({
    data: [
      {
        id: 1,
        expenseNumber: 'EXP-001',
        expenseDate: '2025-11-04',
        categoryName: 'Office Supplies',
        amount: 299.99,
        description: 'Printer cartridges',
        status: 'pending'
      },
      {
        id: 2,
        expenseNumber: 'EXP-002',
        expenseDate: '2025-11-04',
        categoryName: 'Utilities',
        amount: 150.00,
        description: 'Electricity bill',
        status: 'approved'
      }
    ]
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleApproveExpense = useCallback((expenseId) => {
    setExpenses(prev => ({
      data: prev.data.map(expense => 
        expense.id === expenseId
          ? { ...expense, status: 'approved' }
          : expense
      )
    }));
  }, []);

  const columns = [
    { key: 'expenseNumber', header: 'Expense #' },
    { 
      key: 'expenseDate', 
      header: 'Date',
      render: (expense) => new Date(expense.expenseDate).toLocaleDateString()
    },
    { key: 'categoryName', header: 'Category' },
    { 
      key: 'amount', 
      header: 'Amount',
      render: (expense) => `$${expense.amount?.toFixed(2)}`
    },
    { key: 'description', header: 'Description' },
    { 
      key: 'status', 
      header: 'Status',
      render: (expense) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          expense.status === 'approved' 
            ? 'bg-green-100 text-green-800'
            : expense.status === 'pending'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {expense.status}
        </span>
      )
    }
  ];

  const handleApprove = (expense) => {
    if (window.confirm(`Approve expense ${expense.expenseNumber}?`)) {
      handleApproveExpense(expense.id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Expenses</h1>
          <p className="mt-1 text-sm text-gray-600">
            Track and manage business expenses
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Record Expense
        </button>
      </div>

      <DataTable
        columns={columns}
        data={expenses?.data || []}
        isLoading={isLoading}
        onEdit={(expense) => expense.status === 'pending' && handleApprove(expense)}
        actions={true}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Record Expense"
      >
        <ExpenseForm
          onSuccess={(newExpense) => {
            setExpenses(prev => ({
              data: [...prev.data, {
                id: prev.data.length + 1,
                expenseNumber: `EXP-${String(prev.data.length + 1).padStart(3, '0')}`,
                status: 'pending',
                ...newExpense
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
export default Expenses;