import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Activity } from 'lucide-react';

const stats = [
  {
    label: 'Total Revenue',
    value: '$84,254',
    change: '+12.5%',
    positive: true,
    icon: DollarSign,
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-50',
    textColor: 'text-indigo-600',
  },
  {
    label: 'Total Orders',
    value: '3,842',
    change: '+8.2%',
    positive: true,
    icon: ShoppingBag,
    color: 'bg-emerald-500',
    lightColor: 'bg-emerald-50',
    textColor: 'text-emerald-600',
  },
  {
    label: 'Active Users',
    value: '12,631',
    change: '-3.1%',
    positive: false,
    icon: Users,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50',
    textColor: 'text-violet-600',
  },
  {
    label: 'Conversion Rate',
    value: '5.27%',
    change: '+1.8%',
    positive: true,
    icon: Activity,
    color: 'bg-amber-500',
    lightColor: 'bg-amber-50',
    textColor: 'text-amber-600',
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-start justify-between"
        >
          <div>
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
            <div className="flex items-center gap-1 mt-2">
              {stat.positive ? (
                <TrendingUp size={14} className="text-emerald-500" />
              ) : (
                <TrendingDown size={14} className="text-red-500" />
              )}
              <span
                className={`text-xs font-semibold ${
                  stat.positive ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {stat.change}
              </span>
              <span className="text-xs text-slate-400">vs last month</span>
            </div>
          </div>
          <div className={`${stat.lightColor} p-3 rounded-xl`}>
            <stat.icon size={22} className={stat.textColor} />
          </div>
        </div>
      ))}
    </div>
  );
}
