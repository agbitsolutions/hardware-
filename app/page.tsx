import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-8 py-24 shadow-2xl text-center">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight uppercase">
              Welcome to <span className="text-blue-400">agbtechnologies</span> 🔧
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Professional tools, premium materials, and everything you need to build your dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/products" 
                className="px-10 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-200"
              >
                Shop Now
              </Link>
              <Link 
                href="/cart" 
                className="px-10 py-4 bg-gray-800 text-white border border-gray-700 rounded-full font-bold text-lg hover:bg-gray-700 transition-colors duration-200"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>

        {/* Feature section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {[
            { title: "Quality Guaranteed", icon: "💎", desc: "Only the best tools for professionals." },
            { title: "Fast Shipping", icon: "🚀", desc: "Get your tools delivered in record time." },
            { title: "Expert Support", icon: "👨‍🔧", desc: "Need help? Our experts are here for you." }
          ].map((feature, i) => (
            <div key={i} className="p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
