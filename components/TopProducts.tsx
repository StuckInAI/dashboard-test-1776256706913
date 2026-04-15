import { Star } from 'lucide-react';

interface Product {
  name: string;
  category: string;
  sales: number;
  revenue: string;
  rating: number;
  img: string;
}

const products: Product[] = [
  { name: 'MacBook Pro 14"', category: 'Laptops', sales: 384, revenue: '$958K', rating: 4.9, img: '💻' },
  { name: 'iPhone 15 Pro', category: 'Phones', sales: 521, revenue: '$624K', rating: 4.8, img: '📱' },
  { name: 'AirPods Pro', category: 'Audio', sales: 673, revenue: '$168K', rating: 4.7, img: '🎧' },
  { name: 'iPad Air', category: 'Tablets', sales: 289, revenue: '$216K', rating: 4.6, img: '📟' },
  { name: 'Apple Watch S9', category: 'Wearables', sales: 412, revenue: '$165K', rating: 4.5, img: '⌚' },
];

export default function TopProducts() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Top Products</h2>
          <p className="text-sm text-slate-400 mt-0.5">By revenue</p>
        </div>
        <button className="text-sm font-medium text-indigo-600 hover:underline">See all</button>
      </div>
      <div className="space-y-3">
        {products.map((product, idx) => (
          <div key={product.name} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition">
            <span className="text-xl w-8 text-center">{product.img}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">{product.name}</p>
              <p className="text-xs text-slate-400">{product.category}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-semibold text-slate-700">{product.revenue}</p>
              <div className="flex items-center gap-0.5 justify-end">
                <Star size={10} className="text-amber-400 fill-amber-400" />
                <span className="text-xs text-slate-400">{product.rating}</span>
              </div>
            </div>
            <div className="text-xs font-bold text-slate-300 w-4 shrink-0">#{idx + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
