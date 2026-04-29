import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">🛠</span>
          <h1 className="font-bold text-xl tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent uppercase">
            agbtechnologies
          </h1>
        </Link>
        <div className="flex gap-8 items-center font-medium text-gray-600">
          <Link href="/" className="hover:text-black transition-colors duration-200">Home</Link>
          <Link href="/products" className="hover:text-black transition-colors duration-200">Products</Link>
          <Link href="/cart" className="relative group hover:text-black transition-colors duration-200">
            <span>Cart</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
