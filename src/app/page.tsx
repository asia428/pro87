import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-extrabold text-blue-600">ShopEase</h1>
        <nav className="space-x-6 font-medium hidden md:block">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/products" className="hover:text-blue-600 transition">Products</Link>
          <Link href="/about" className="hover:text-blue-600 transition">About</Link>
          <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center px-8 py-16 md:py-24">
        
        {/* Left Side Content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Your Style, <span className="text-blue-600">Your Store</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-md">
            Discover the best deals on clothing, accessories, and more.
            Shop smart, live stylish with ShopEase.
          </p>
          <div className="space-x-4">
            <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition">
              Shop Now
            </button>
            <button className="px-6 py-3 border border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <img
            src="pic 1.jfif"
            alt="Shopping"
            className="w-96 h-96 object-cover rounded-xl shadow-lg"
          />
        </div>
      </section>
    </div>
  );
}
