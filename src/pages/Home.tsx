import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Headphones, Wind, Briefcase, Plane, TreePine, TrainFront } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PRODUCTS, CATEGORIES } from '@/src/constants';
import ProductCard from '@/src/components/ProductCard';
import TrustBlock from '@/src/components/TrustBlock';
import EmailCapture from '@/src/components/EmailCapture';
import { motion } from 'motion/react';

const useCases = [
  { icon: Briefcase, label: 'Office' },
  { icon: Plane, label: 'Travel' },
  { icon: TreePine, label: 'Outdoor' },
  { icon: TrainFront, label: 'Commute' },
];

export default function Home() {
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-24 text-white sm:py-32">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1920"
            alt="Hero Background"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <Badge className="mb-4 bg-blue-600 hover:bg-blue-600">NEW ARRIVALS</Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Affordable Everyday Tech That Fits Your Life
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Premium audio and cooling solutions designed for comfort, mobility, and high performance.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                <Link to="/category/earbuds">Shop Earbuds</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900" asChild>
                <Link to="/category/fans">Shop Fans</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="group relative h-80 overflow-hidden rounded-2xl bg-slate-100"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h2 className="text-3xl font-bold">{category.name}</h2>
                <p className="mt-2 text-slate-200">{category.description}</p>
                <div className="mt-4 flex items-center gap-2 font-semibold">
                  Shop Now <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Best Sellers</h2>
            <p className="mt-2 text-slate-500">Our most loved products by thousands of customers.</p>
          </div>
          <Link to="/category/earbuds" className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-500 sm:flex">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-8 md:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Designed For Your Life</h2>
            <p className="mt-4 text-slate-500">Our tech adapts to your environment, wherever you go.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {useCases.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-4 rounded-xl bg-white p-8 shadow-sm transition-transform hover:-translate-y-1">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <item.icon className="h-8 w-8" />
                </div>
                <span className="font-bold text-slate-900">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 text-white sm:p-16">
          <div className="relative z-10 flex flex-col items-center text-center md:flex-row md:text-left">
            <div className="flex-1">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <Zap className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-bold uppercase tracking-widest">Flash Sale</span>
              </div>
              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Stay Cool This Summer</h2>
              <p className="mt-4 text-xl text-blue-100">Get up to 40% off on all portable fans. Limited time offer.</p>
              <Button size="lg" className="mt-8 bg-white text-blue-600 hover:bg-blue-50" asChild>
                <Link to="/category/fans">Claim Discount</Link>
              </Button>
            </div>
            <div className="mt-12 md:mt-0 md:ml-12">
              <img
                src="https://images.unsplash.com/photo-1622543925917-763c34d15384?auto=format&fit=crop&q=80&w=600"
                alt="Flash Sale Product"
                className="h-64 w-64 rounded-2xl object-cover shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
        </div>
      </section>

      <TrustBlock />
      <EmailCapture />
    </div>
  );
}
