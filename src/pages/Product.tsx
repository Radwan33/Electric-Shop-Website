import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  CheckCircle2, 
  ChevronRight, 
  Home,
  ShoppingCart,
  Zap,
  Clock
} from 'lucide-react';
import { PRODUCTS } from '@/src/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import TrustBlock from '@/src/components/TrustBlock';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '@/src/context/CartContext';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [showSticky, setShowSticky] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setShowSticky(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Button asChild>
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    );
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="relative flex flex-col gap-16 pb-24">
      {/* Breadcrumbs */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="flex items-center gap-1 hover:text-blue-600">
            <Home className="h-4 w-4" /> Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link to={`/category/${product.category}`} className="hover:text-blue-600 capitalize">
            {product.category}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-slate-900">{product.name}</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            {discount > 0 && (
              <Badge className="absolute left-6 top-6 h-10 px-4 text-lg bg-red-500 hover:bg-red-600">
                SAVE {discount}%
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`} />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-900">{product.rating}/5</span>
                <span className="text-sm text-slate-500">({product.reviews.length} Reviews)</span>
              </div>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-slate-600">
                {product.description}
              </p>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-blue-600">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-slate-400 line-through">${product.originalPrice}</span>
              )}
            </div>

            {/* Urgency */}
            <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700">
              <Clock className="h-5 w-5 animate-pulse" />
              <div className="text-sm font-semibold">
                Limited Stock: Only {product.stock} left in stock!
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button 
                size="lg" 
                className="h-16 text-xl bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-200"
                onClick={() => addToCart(product)}
              >
                ADD TO CART - FREE SHIPPING
              </Button>
              <div className="flex items-center justify-center gap-6 text-xs text-slate-500">
                <div className="flex items-center gap-1"><Truck className="h-4 w-4" /> 7-15 Day Delivery</div>
                <div className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> Secure Checkout</div>
                <div className="flex items-center gap-1"><RefreshCw className="h-4 w-4" /> 30-Day Returns</div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Key Features</h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Hook Section */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Designed for Everyday Comfort & Mobility
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Whether you're at the office, the gym, or traveling the world, our tech is built to keep up with your lifestyle without breaking the bank.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
              {['Office', 'Gym', 'Travel', 'Outdoor'].map((use) => (
                <div key={use} className="flex flex-col items-center gap-2">
                  <div className="h-1 w-12 bg-blue-600" />
                  <span className="text-xl font-bold">{use}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Customer Reviews</h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            </div>
            <span className="font-bold">4.8/5 based on 1,200+ orders</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {product.reviews.length > 0 ? product.reviews.map((review) => (
            <div key={review.id} className="rounded-2xl bg-slate-50 p-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-slate-300'}`} />
                ))}
              </div>
              <p className="mt-4 text-slate-600 italic">"{review.comment}"</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-slate-900">{review.user}</span>
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>
            </div>
          )) : (
            <div className="col-span-3 text-center text-slate-500">
              No reviews yet. Be the first to review!
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>How long is the shipping?</AccordionTrigger>
            <AccordionContent>
              We ship worldwide. Delivery typically takes 7-15 business days depending on your location.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is there a warranty?</AccordionTrigger>
            <AccordionContent>
              Yes, all Ryvap products come with a 1-year limited warranty against manufacturing defects.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Can I return my order?</AccordionTrigger>
            <AccordionContent>
              We offer a 30-day money-back guarantee. If you're not satisfied, you can return your product for a full refund.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <TrustBlock />

      {/* Sticky Buy Button */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white p-4 shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 line-through">${product.originalPrice}</span>
                <span className="text-xl font-bold text-blue-600">${product.price}</span>
              </div>
              <Button 
                size="lg" 
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={() => addToCart(product)}
              >
                ADD TO CART
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
