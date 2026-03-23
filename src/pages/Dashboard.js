import React from 'react';
import { 
  ShoppingCart, 
  Package, 
  DollarSign, 
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color = 'blue', subtitle }) => (
  <div className="bg-white overflow-hidden shadow rounded-lg">
    <div className="p-5">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <Icon className={`h-6 w-6 text-${color}-400`} />
        </div>
        <div className="ml-5 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
            <dd>
              <div className="text-lg font-medium text-gray-900">{value}</div>
              {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  // Removed react-query usage and service calls — use simple placeholders
  const salesSummary = null; // placeholder for sales summary data
  const inventoryValue = null; // placeholder for inventory value data
  const lowStockAlerts = { data: [] }; // placeholder for low stock alerts

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Overview of your business performance
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Monthly Sales"
          value={`$${salesSummary?.data?.totalSales?.toLocaleString() || '0'}`}
          subtitle={`${salesSummary?.data?.totalTransactions || 0} transactions`}
          icon={ShoppingCart}
          color="green"
        />
        <StatCard
          title="Inventory Value"
          value={`$${inventoryValue?.data?.toLocaleString() || '0'}`}
          icon={Package}
          color="blue"
        />
        <StatCard
          title="Low Stock Items"
          value={lowStockAlerts?.data?.length || 0}
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Average Sale"
          value={`$${salesSummary?.data?.averageSale?.toLocaleString() || '0'}`}
          icon={TrendingUp}
          color="purple"
        />
      </div>
    </div>
  );
};

export default Dashboard;
