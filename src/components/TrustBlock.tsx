import { Truck, ShieldCheck, RefreshCw, Star } from 'lucide-react';

const trustItems = [
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: '7-15 days worldwide delivery'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    description: '100% encrypted checkout'
  },
  {
    icon: Star,
    title: 'Quality Checked',
    description: 'Inspected before shipping'
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '30-day money back guarantee'
  }
];

export default function TrustBlock() {
  return (
    <div className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-xs text-slate-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
