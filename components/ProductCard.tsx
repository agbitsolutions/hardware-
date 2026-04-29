import Link from 'next/link';

export default function ProductCard({ product }: any) {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      <div className="aspect-square w-full overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">{product.category}</span>
          <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
        </div>
        <h2 className="font-bold text-lg text-gray-800 mb-4 line-clamp-1">{product.name}</h2>
        <Link 
          href={`/products/${product.id}`} 
          className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors duration-200"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
