import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, Truck, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="mx-auto flex h-[70vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Order Placed Successfully!</h1>
        <p className="mt-4 text-lg text-slate-500">Thank you for your purchase. We've sent a confirmation email to your inbox.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button className="bg-blue-600 hover:bg-blue-700" asChild>
            <Link to="/track-order">Track My Order</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Button className="mt-4 bg-blue-600 hover:bg-blue-700" asChild>
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">Checkout</h1>
      
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Checkout Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleCheckout} className="space-y-8">
            <section>
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <Truck className="h-5 w-5 text-blue-600" /> Shipping Information
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">First Name</label>
                  <Input placeholder="John" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Last Name</label>
                  <Input placeholder="Doe" required />
                </div>
                <div className="col-span-full flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Address</label>
                  <Input placeholder="123 Street Name" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">City</label>
                  <Input placeholder="New York" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Postal Code</label>
                  <Input placeholder="10001" required />
                </div>
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <CreditCard className="h-5 w-5 text-blue-600" /> Payment Method
              </h2>
              <div className="mt-6 space-y-4">
                <div className="rounded-xl border-2 border-blue-600 bg-blue-50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-4 w-4 rounded-full border-4 border-blue-600 bg-white" />
                      <span className="font-bold text-slate-900">Credit / Debit Card</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-6 w-10 rounded bg-slate-200" />
                      <div className="h-6 w-10 rounded bg-slate-200" />
                    </div>
                  </div>
                  <div className="mt-4 space-y-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-slate-700">Card Number</label>
                      <Input placeholder="0000 0000 0000 0000" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-700">Expiry Date</label>
                        <Input placeholder="MM / YY" required />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-slate-700">CVC</label>
                        <Input placeholder="123" required />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Button 
              type="submit" 
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-xl font-bold"
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
            </Button>
            
            <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
              <ShieldCheck className="h-4 w-4 text-green-600" />
              Secure 256-bit SSL Encrypted Payment
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>
            <div className="mt-6 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-slate-500 capitalize">{item.category}</p>
                  </div>
                  <p className="text-sm font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            
            <Separator className="my-6" />
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
              <Separator />
              <div className="flex justify-between text-xl font-bold text-slate-900">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
