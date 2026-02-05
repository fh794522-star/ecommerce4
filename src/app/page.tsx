import React from "react";

const products = [
  {
    name: "Wireless Noise Cancelling Headphones",
    price: "$299",
    img: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "RGB Gaming Keyboard",
    price: "$150",
    img: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Smart Watch Pro",
    price: "$220",
    img: "https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Ultra HD Webcam",
    price: "$110",
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Portable Bluetooth Speaker",
    price: "$95",
    img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Fast Charging Power Bank",
    price: "$70",
    img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
  },
];

export default function ElectronicAccessoriesVIP() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=2000&q=80"
          alt="tech background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-purple-900/90 via-black/90 to-blue-900/90" />

      {/* Glow Lights */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-600 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse" />

      {/* Navbar */}
      <nav className="sticky top-0 backdrop-blur-xl bg-black/50 border-b border-purple-800/40">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-3xl font-extrabold bg-linear-to-r from-cyan-400 via-pink-500 to-yellow-400 text-transparent bg-clip-text">
            ElectroHub ⚡
          </h1>

          <div className="hidden md:flex gap-8 text-gray-200 font-medium">
            <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            <a href="#products" className="hover:text-pink-400 transition">Products</a>
            <a href="#features" className="hover:text-yellow-300 transition">Features</a>
            <a href="#contact" className="hover:text-green-400 transition">Contact</a>
          </div>

          <button className="px-6 py-2 rounded-xl bg-linear-to-r from-pink-500 to-purple-600 hover:scale-110 transition font-semibold shadow-lg">
            Cart 🛒
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="text-center py-28 px-6">
        <h2 className="text-cyan-400 font-semibold tracking-widest mb-4">
          NEXT GENERATION TECH STORE
        </h2>

        <h1 className="text-6xl md:text-7xl font-extrabold bg-linear-to-r from-cyan-400 via-pink-500 to-yellow-300 text-transparent bg-clip-text leading-tight">
          Upgrade Your Digital Lifestyle
        </h1>

        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg">
          Discover powerful accessories built for performance, gaming, and
          productivity. Technology that makes your life faster and smarter.
        </p>

        <button className="mt-10 px-12 py-4 rounded-2xl bg-linear-to-r from-cyan-500 to-blue-600 hover:scale-110 transition font-semibold shadow-2xl">
          Explore Products
        </button>
      </section>

      {/* Features */}
      <section id="features" className="px-6 pb-24">
        <h2 className="text-4xl font-bold text-center mb-4">
          Why Customers Love ElectroHub
        </h2>
        <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto">
          We combine innovation, style, and reliability to bring you accessories
          that truly stand out.
        </p>

        <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {[
            "Latest Technology",
            "Premium Build Quality",
            "1 Year Warranty",
            "Lightning Fast Delivery",
          ].map((item) => (
            <div
              key={item}
              className="p-8 rounded-3xl bg-linear-to-br from-purple-700/40 to-blue-700/40 border border-purple-500/30 hover:scale-110 hover:-translate-y-2 transition duration-300 shadow-xl"
            >
              <h3 className="text-xl font-semibold text-center">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="px-6 pb-28">
        <h2 className="text-4xl font-bold text-center mb-4">Trending Gadgets</h2>
        <p className="text-center text-gray-300 mb-16">
          Hand‑picked electronic accessories for modern users.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {products.map((p, i) => (
            <div
              key={i}
              className="group rounded-3xl overflow-hidden bg-linear-to-br from-black/60 to-purple-900/40 border border-purple-700/40 hover:scale-105 transition duration-300 shadow-2xl"
            >
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-gray-300 mt-2">{p.price}</p>

                <button className="mt-4 w-full py-3 rounded-xl bg-linear-to-r from-cyan-500 to-purple-600 hover:opacity-90 font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-10">Contact Us</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              placeholder="Your Name"
              className="p-4 rounded-xl bg-black/40 border border-purple-700/40 focus:outline-none"
            />
            <input
              placeholder="Your Email"
              className="p-4 rounded-xl bg-black/40 border border-purple-700/40 focus:outline-none"
            />
          </div>

          <textarea
            placeholder="Message"
            rows={5}
            className="mt-6 w-full p-4 rounded-xl bg-black/40 border border-purple-700/40 focus:outline-none"
          />

          <button className="mt-6 px-12 py-4 rounded-2xl bg-linear-to-r from-pink-500 to-purple-600 hover:scale-110 transition font-semibold shadow-lg">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 border-t border-purple-800/40 text-gray-400">
        © 2026 ElectroHub — Designed to Impress.
      </footer>
    </div>
  );
}
