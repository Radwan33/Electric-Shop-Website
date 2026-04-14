import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '@/src/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useCart } from '@/src/context/CartContext';

interface ProductCardProps {
  product: Product;
  key?: string;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card className="group overflow-hidden border-none shadow-sm transition-all hover:shadow-md">
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {discount > 0 && (
          <Badge className="absolute left-2 top-2 bg-red-500 hover:bg-red-600">
            {discount}% OFF
          </Badge>
        )}
        {product.isBestSeller && (
          <Badge className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700">
            BEST SELLER
          </Badge>
        )}
      </Link>
      <CardContent className="p-4">
        <div className="flex items-center gap-1">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`} 
              />
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500">
            ({product.reviews.length})
          </span>
        </div>
        <h3 className="mt-1 text-base font-semibold text-slate-900 group-hover:text-blue-600">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-slate-900">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">${product.originalPrice}</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gap-2 bg-blue-600 hover:bg-blue-700"
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
