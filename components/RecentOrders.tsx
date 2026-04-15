import { CheckCircle, Clock, XCircle, Truck } from 'lucide-react';

type OrderStatus = 'Delivered' | 'Pending' | 'Cancelled' | 'Shipped';

interface Order {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: OrderStatus;
  date: string;
  avatar: string;
}

const orders: Order[] = [
  { id: '#ORD-1042', customer: 'Sarah Mitchell', product: 'MacBook Pro 14"', amount: '$2,499', status: 'Delivered', date: 'Jul 12, 2024', avatar: 'SM' },
  { id: '#ORD-1041', customer: 'James Caldwell', product: 'Sony WH-1000XM5', amount: '$349', status: 'Shipped', date: 'Jul 11, 2024', avatar: 'JC' },
  { id: '#ORD-1040', customer: 'Emily Torres', product: 'iPad Air 5th Gen', amount: '$749', status: 'Pending', date: 'Jul 10, 2024', avatar: 'ET' },
  { id: '#ORD-1039', customer: 'David Kim', product: 'iPhone 15 Pro', amount: '$1,199', status: 'Delivered', date: 'Jul 9, 2024', avatar: 'DK' },
  { id: '#ORD-1038', customer: 'Anna Williams', product: 'Dell XPS 15', amount: '$1,899', status: 'Cancelled', date: 'Jul 8, 2024', avatar: 'AW' },
];

const statusConfig: Record<OrderStatus, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  Delivered: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', label: 'Delivered' },
  Pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', label: 'Pending' },
  Cancelled: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', label: 'Cancelled' },
  Shipped: { icon: Truck, color: 'text-indigo-600', bg: 'bg-indigo-50', label: 'Shipped' },
};

const avatarColors = ['bg-indigo-200 text-indigo-700', 'bg-emerald-200 text-emerald-700', 'bg-violet-200 text-violet-700', 'bg-amber-200 text-amber-700', 'bg-pink-200 text-pink-700'];

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Recent Orders</h2>
          <p className="text-sm text-slate-400 mt-0.5">Latest 5 transactions</p>
        </div>
        <button className="text-sm font-medium text-indigo-600 hover:underline">View all</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left">
              <th className="text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Order</th>
              <th className="text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Customer</th>
              <th className="text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 hidden md:table-cell">Product</th>
              <th className="text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Amount</th>
              <th className="text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3">Status</th>
              <th className="text-xs font-semibold text-slate-400 uppercase tracking-wide pb-3 hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map((order, idx) => {
              const sc = statusConfig[order.status];
              const StatusIcon = sc.icon;
              return (
                <tr key={order.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 pr-4">
                    <span className="text-sm font-medium text-slate-700">{order.id}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${avatarColors[idx % avatarColors.length]}`}>
                        {order.avatar}
                      </div>
                      <span className="text-sm text-slate-700 whitespace-nowrap">{order.customer}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 hidden md:table-cell">
                    <span className="text-sm text-slate-500">{order.product}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-sm font-semibold text-slate-700">{order.amount}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${sc.bg} ${sc.color}`}>
                      <StatusIcon size={12} />
                      {sc.label}
                    </span>
                  </td>
                  <td className="py-3 hidden sm:table-cell">
                    <span className="text-sm text-slate-400">{order.date}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
