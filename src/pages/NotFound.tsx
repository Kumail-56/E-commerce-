import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, ShoppingBag, ArrowRight, Compass, AlertCircle } from 'lucide-react';

const popularLinks = [
  { label: 'Shop All Products', path: '/shop', icon: ShoppingBag },
  { label: 'Browse Categories', path: '/categories', icon: Compass },
  { label: 'Your Orders', path: '/orders', icon: AlertCircle },
  { label: 'Help & FAQ', path: '/faq', icon: AlertCircle },
];

export default function NotFound() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center container-page py-20">
      <div className="text-center max-w-2xl mx-auto">
        {/* Large 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h1 className="font-display text-[8rem] md:text-[12rem] font-bold leading-none clip-text bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 bg-clip-text">
            404
          </h1>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Oops! Page Not Found</h2>
          <p className="text-neutral-700 dark:text-neutral-300 max-w-md mx-auto">
            The page you are looking for might have been moved, deleted, or never existed. Let's get you back on
            track.
          </p>
        </motion.div>

        {/* Search */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 max-w-md mx-auto"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-neutral-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products..."
              className="input pl-12 pr-4 text-center"
            />
          </div>
          <button type="submit" className="btn-primary mt-3 w-full">
            Search <ArrowRight className="h-4 w-4" />
          </button>
        </motion.form>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 flex flex-wrap justify-center gap-3"
        >
          <Link to="/" className="btn-primary px-6 py-3 text-base">
            <Home className="h-5 w-5" /> Go Home
          </Link>
          <Link to="/shop" className="btn-outline px-6 py-3 text-base">
            <ShoppingBag className="h-5 w-5" /> Browse Products
          </Link>
        </motion.div>

        {/* Popular Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12"
        >
          <p className="text-sm font-medium text-gray-500 dark:text-neutral-400 mb-4">Popular Links</p>
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {popularLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="card p-4 flex items-center gap-3 hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all group"
              >
                <link.icon className="h-5 w-5 text-primary-600 dark:text-primary-400 shrink-0" />
                <span className="text-sm font-medium text-left">{link.label}</span>
                <ArrowRight className="h-4 w-4 ml-auto text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition" />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
