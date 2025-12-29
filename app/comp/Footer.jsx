"use client";

import { Mail, Facebook,
  Instagram,
  Linkedin,
  Twitter, } from "lucide-react";


export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0c0c0c] to-black text-gray-300">
      <div className="max-w-8xl mx-auto px-22 pt-20 pb-10 font-semibold">

     
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">

          <div className="space-y-3">
            <h4 className="text-white font-medium">Sell a home</h4>
            <p className="text-gray-400">Request an offer</p>
            <p className="text-gray-400">Pricing</p>
            <p className="text-gray-400">Review</p>
            <p className="text-gray-400">Store</p>
          </div>

      
          <div className="space-y-3">
            <h4 className="text-white font-medium">Buy, rent and sell</h4>
            <p className="text-gray-400">Buy and sell properties</p>
            <p className="text-gray-400">Rent home</p>
            <p className="text-gray-400">Builder trade-up</p>
            <p className="text-gray-400">Reliability</p>
          </div>

       
          <div className="space-y-4">
            <div>
              <h4 className="text-white font-medium mb-2">Contact Us</h4>
              <p className="text-gray-400">+009 (5678) 357-876</p>
              <p className="text-gray-400">+009 (5678) 357-876</p>
            </div>

            <div>
              <h4 className="text-white font-medium mb-2">Follow us:</h4>
              <div className="flex gap-4 text-gray-400">
  <Facebook size={16} className="hover:text-white cursor-pointer" />
  <Instagram size={16} className="hover:text-white cursor-pointer" />
  <Linkedin size={16} className="hover:text-white cursor-pointer" />
  <Twitter size={16} className="hover:text-white cursor-pointer" />
</div>

            </div>

            <div>
              <h4 className="text-white font-medium mb-2">Locations</h4>
              <p className="text-gray-400">
                Street 34890 Rd. new <br />
                york, London
              </p>
            </div>
          </div>

          
          <div className="flex md:justify-end">
            <div className="border border-gray-700 rounded-full px-4 py-2 flex items-center gap-2 text-sm">
              <Mail size={14} />
              <span>hello@realco.com</span>
            </div>
          </div>
        </div>

        
        <div className="relative my-16">
          <div className="border-t border-gray-800" />
        </div>

       
        <div className="relative text-center">
          <h1 className="text-[12vw] leading-none font-semibold text-gray-800/40 select-none">
            Dream-Home
          </h1>
        </div>

       
        <div className="mt-16 pt-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>Copyright 2025 realco all rights reserved</p>
          <p>Privacy & policy</p>
        </div>

      </div>
    </footer>
  );
}
