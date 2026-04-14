import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/category/earbuds" className="text-base text-slate-600 hover:text-blue-600">Earbuds</Link></li>
              <li><Link to="/category/fans" className="text-base text-slate-600 hover:text-blue-600">Portable Fans</Link></li>
              <li><Link to="/" className="text-base text-slate-600 hover:text-blue-600">Best Sellers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Support</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/track-order" className="text-base text-slate-600 hover:text-blue-600">Track Order</Link></li>
              <li><Link to="/policy/shipping" className="text-base text-slate-600 hover:text-blue-600">Shipping Policy</Link></li>
              <li><Link to="/policy/returns" className="text-base text-slate-600 hover:text-blue-600">Returns & Refunds</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/policy/about" className="text-base text-slate-600 hover:text-blue-600">About Us</Link></li>
              <li><Link to="/policy/contact" className="text-base text-slate-600 hover:text-blue-600">Contact</Link></li>
              <li><Link to="/policy/privacy" className="text-base text-slate-600 hover:text-blue-600">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Newsletter</h3>
            <p className="mt-4 text-base text-slate-600">Get exclusive deals and early access.</p>
            <form className="mt-4 flex max-w-md gap-x-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full min-w-0 flex-auto rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="flex-none rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 pt-8 text-center">
          <p className="text-base text-slate-400">&copy; 2024 Ryvap. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
