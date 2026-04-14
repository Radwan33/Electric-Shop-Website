import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function EmailCapture() {
  return (
    <section className="bg-blue-600 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get Exclusive Deals
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            Join 10,000+ happy customers and get 10% off your first order.
          </p>
          <form className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="Enter your email"
              className="h-12 border-none bg-white text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-white/50"
              required
            />
            <Button size="lg" className="h-12 bg-slate-900 text-white hover:bg-slate-800">
              Subscribe
            </Button>
          </form>
          <p className="mt-3 text-xs text-blue-200">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
