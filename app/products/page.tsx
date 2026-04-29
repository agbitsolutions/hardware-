import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

async function getProducts() {
  try {
    // In a real app, you'd use a full URL or relative path if it's a Server Component
    // Since this is a server component, we can call Prisma directly to avoid unnecessary fetch
    // But for the sake of the user's structure, I'll use fetch if possible, 
    // though Prisma is better here.
    const res = await fetch("http://localhost:3000/api/products", {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch (e) {
    return [];
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Our Collection</h1>
            <p className="text-gray-500 text-lg">Browse through our high-quality hardware inventory.</p>
          </div>
          <div className="text-sm font-medium text-gray-400">
            Showing {products.length} products
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="text-xl font-bold text-gray-800">No products found</h3>
            <p className="text-gray-500">Check back later or try refreshing.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p: any) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
