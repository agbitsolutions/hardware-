import Navbar from "@/components/Navbar";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

async function getProduct(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
  });
  return product;
}

export default async function ProductPage({ params }: any) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <Link 
          href="/products" 
          className="inline-flex items-center text-gray-500 hover:text-black mb-8 transition-colors"
        >
          <span className="mr-2">←</span> Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="relative group">
            <div className="aspect-square rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-inner">
              <img 
                src={product.image} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                alt={product.name}
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <div className="prose prose-gray mb-10">
              <p className="text-lg text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-gray-800 hover:shadow-lg transition-all active:scale-95 disabled:opacity-50" disabled={product.stock === 0}>
                Add to Cart
              </button>
              <button className="p-4 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors">
                <span className="text-xl">🤍</span>
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-12 pt-12 border-t border-gray-100 grid grid-cols-2 gap-8 text-sm">
              <div>
                <span className="block text-gray-400 mb-1">Stock Available</span>
                <span className="font-bold text-gray-900">{product.stock} units</span>
              </div>
              <div>
                <span className="block text-gray-400 mb-1">Created At</span>
                <span className="font-bold text-gray-900">{new Date(product.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
