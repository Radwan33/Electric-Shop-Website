import React, { useState } from 'react';
import { Search, Package, Truck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTracking(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Track Your Order</h1>
        <p className="mt-4 text-lg text-slate-500">
          Enter your order ID and email to see the current status of your shipment.
        </p>
      </div>

      <Card className="mt-12">
        <CardContent className="pt-6">
          <form onSubmit={handleTrack} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="orderId" className="text-sm font-medium text-slate-700">Order ID</label>
                <Input
                  id="orderId"
                  placeholder="e.g. #RYV-12345"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <Button type="submit" className="h-12 bg-blue-600 hover:bg-blue-700">
              <Search className="mr-2 h-4 w-4" /> Track Order
            </Button>
          </form>
        </CardContent>
      </Card>

      {isTracking && (
        <div className="mt-12 space-y-8">
          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-slate-200" />
            
            <div className="relative flex items-center gap-6 pb-8">
              <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Order Placed</h3>
                <p className="text-sm text-slate-500">March 10, 2024 - 10:30 AM</p>
              </div>
            </div>

            <div className="relative flex items-center gap-6 pb-8">
              <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Processed & Packed</h3>
                <p className="text-sm text-slate-500">March 11, 2024 - 02:15 PM</p>
              </div>
            </div>

            <div className="relative flex items-center gap-6 pb-8">
              <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">In Transit</h3>
                <p className="text-sm text-slate-500">March 12, 2024 - 09:00 AM</p>
                <p className="mt-1 text-xs text-blue-600">Arrived at local sorting facility</p>
              </div>
            </div>

            <div className="relative flex items-center gap-6">
              <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-400">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-400">Delivered</h3>
                <p className="text-sm text-slate-400">Estimated: March 15-18</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
