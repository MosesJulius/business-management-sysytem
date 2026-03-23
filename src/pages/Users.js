// src/pages/Users.jsx
import React, { useState } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import UserForm from '../components/users/UserForm.js';

const Users = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Removed react-query usage — use local state for users
  const [users, setUsers] = useState({
    data: [
      { id: 1, firstName: 'Alice', lastName: 'Mwangi', email: 'alice@example.com', roleName: 'Admin', branchName: 'HQ', isActive: true },
      { id: 2, firstName: 'John', lastName: 'Doe', email: 'john@example.com', roleName: 'User', branchName: 'Branch A', isActive: false }
    ]
  });
  const [isLoading, setIsLoading] = useState(false);

  const columns = [
    { key: 'firstName', header: 'First Name' },
    { key: 'lastName', header: 'Last Name' },
    { key: 'email', header: 'Email' },
    { key: 'roleName', header: 'Role' },
    { key: 'branchName', header: 'Branch' },
    { 
      key: 'isActive', 
      header: 'Status',
      render: (user) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          user.isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {user.isActive ? 'Active' : 'Inactive'}
        </span>
      )
    }
  ];

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDelete = (user) => {
    if (window.confirm(`Are you sure you want to deactivate ${user.firstName} ${user.lastName}?`)) {
      // Local deactivate: mark user inactive (or remove)
      setUsers(prev => ({ data: prev.data.map(u => u.id === user.id ? { ...u, isActive: false } : u) }));
      // Close editor if we were editing this user
      if (editingUser?.id === user.id) {
        setEditingUser(null);
        setIsFormOpen(false);
      }
    }
  };

  const handleFormSuccess = (newUser) => {
    // If the form returns a newUser object, add or update local state
    if (newUser) {
      setUsers(prev => {
        // If editing existing user, replace; otherwise append
        if (newUser.id) {
          return { data: prev.data.map(u => (u.id === newUser.id ? newUser : u)) };
        }
        const nextId = prev.data.length ? Math.max(...prev.data.map(u => u.id)) + 1 : 1;
        return { data: [...prev.data, { id: nextId, ...newUser }] };
      });
    }
    setIsFormOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Users</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage system users and permissions
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Add User
        </button>
      </div>

      <DataTable
        columns={columns}
        data={users?.data || []}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingUser(null);
        }}
        title={editingUser ? 'Edit User' : 'Add User'}
      >
        <UserForm
          user={editingUser}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingUser(null);
          }}
        />
      </Modal>
    </div>
  );
}
export default Users;