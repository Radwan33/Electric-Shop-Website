import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/src/context/CartContext';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="mt-4 text-lg text-slate-500">Looks like you haven't added anything to your cart yet.</p>
        <Button className="mt-8 bg-blue-600 hover:bg-blue-700" asChild>
          <Link to="/">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">Shopping Cart</h1>
      
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="flex flex-col gap-8">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 sm:gap-6">
                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-32 sm:w-32">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        <Link to={`/product/${item.id}`} className="hover:text-blue-600">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 capitalize">{item.category}</p>
                    </div>
                    <p className="text-lg font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-slate-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-slate-500 hover:text-blue-600"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-slate-500 hover:text-blue-600"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-1 text-sm font-medium text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl bg-slate-50 p-8">
            <h2 className="text-xl font-bold text-slate-900">Order Summary</h2>
            
            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-base text-slate-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base text-slate-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
              <Separator />
              <div className="flex justify-between text-xl font-bold text-slate-900">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <Button className="mt-8 w-full h-12 bg-blue-600 hover:bg-blue-700 text-lg" asChild>
              <Link to="/checkout">
                Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            
            <p className="mt-4 text-center text-xs text-slate-400">
              Taxes calculated at checkout. Secure payment guaranteed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
