import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '@/src/constants';
import ProductCard from '@/src/components/ProductCard';
import { Button } from '@/components/ui/button';
import { ChevronRight, Home } from 'lucide-react';

export default function CategoryPage() {
  const { id } = useParams<{ id: string }>();
  const category = CATEGORIES.find(c => c.id === id);
  const products = PRODUCTS.filter(p => p.category === id);

  if (!category) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Category not found</h1>
        <Button asChild>
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="flex items-center gap-1 hover:text-blue-600">
          <Home className="h-4 w-4" /> Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-slate-900">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">{category.name}</h1>
          <p className="mt-2 text-lg text-slate-500">{category.description}</p>
        </div>
        <div className="text-sm text-slate-500">
          Showing {products.length} products
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-8 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Empty State */}
      {products.length === 0 && (
        <div className="mt-24 text-center">
          <p className="text-lg text-slate-500">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
