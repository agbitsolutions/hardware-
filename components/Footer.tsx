import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-6 group">
            <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">🛠</span>
            <h2 className="font-bold text-xl tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent uppercase">
              agbtechnologies
            </h2>
          </Link>
          <p className="text-gray-500 max-w-sm leading-relaxed">
            Leading provider of industrial hardware, professional tools, and high-quality materials. Empowering builders and creators since inception.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
          <ul className="space-y-4 text-gray-600 font-medium">
            <li><Link href="/" className="hover:text-black transition-colors">Home</Link></li>
            <li><Link href="/products" className="hover:text-black transition-colors">Products</Link></li>
            <li><Link href="/cart" className="hover:text-black transition-colors">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Contact Info</h3>
          <ul className="space-y-4 text-gray-600 font-medium">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="text-blue-500 shrink-0" />
              <span>Vishveshwar, Mangalwarpeth <br /> Pune 411011</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-blue-500 shrink-0" />
              <a href="mailto:support@agbtechnologies.com" className="hover:text-black transition-colors">
                support@agbtechnologies.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-blue-500 shrink-0" />
              <a href="tel:+919049874780" className="hover:text-black transition-colors">
                +91 9049874780
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-50 flex flex-col md:row justify-between items-center gap-4 text-sm text-gray-400">
        <p>© {new Date().getFullYear()} agbtechnologies. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
