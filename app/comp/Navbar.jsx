"use client";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-8xl mx-auto  py-4 flex items-center justify-between">

        <div className="flex items-center gap-2 font-semibold text-lg text-gray-900">
          <span className="inline-block w-6 h-6 rounded bg-black" />
          Rcalco
        </div>

        <nav className="hidden md:flex items-center bg-gray-100 rounded-xl px-4 py-2 gap-1 text-sm">
          <span className="px-6 py-3 rounded-xl bg-white shadow text-gray-900 font-semibold cursor-pointer">
            Home
          </span>
          <span className="px-6 py-3 rounded-xl text-gray-600 hover:text-black font-semibold  cursor-pointer">
            About Us
          </span>
          <span className="px-6 py-3 rounded-xl text-gray-600 hover:text-black font-semibold  cursor-pointer">
            Listing
          </span>
          <span className="px-6 py-3 rounded-xl text-gray-600 hover:text-black font-semibold  cursor-pointer">
            Property
          </span>
        </nav>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600 hover:text-black cursor-pointer">
            Login/Sign up
          </span>

          <button className="bg-[#120b0b] text-white px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition">
            Add listing
          </button>
        </div>

      </div>
    </header>
  );
}
