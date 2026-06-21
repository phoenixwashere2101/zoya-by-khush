"use client";

import Image from "next/image";
import { ShoppingBag, Search, Heart, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        <div className="flex items-center gap-8">
          <a href="#">Home</a>
          <a href="#">Collections</a>
          <a href="#">New Arrivals</a>
        </div>

        <Image
          src="/logo.png"
          alt="Zoya by Khush"
          width={180}
          height={60}
        />

        <div className="flex items-center gap-5">
          <Search className="cursor-pointer hover:text-yellow-400 transition" />
          <Heart className="cursor-pointer hover:text-yellow-400 transition" />
          <ShoppingBag className="cursor-pointer hover:text-yellow-400 transition" />
          <User className="cursor-pointer hover:text-yellow-400 transition" />
        </div>

      </div>
    </nav>
  );
}