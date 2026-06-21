"use client";

export default function HeroSlider() {
  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-b from-black to-neutral-900 text-white">
      <div className="text-center">
        <h1 className="text-7xl font-bold mb-6">
          Timeless Indian Elegance
        </h1>

        <p className="text-xl text-gray-300 mb-8">
          Luxury Kurtis, Sarees & Designer Wear
        </p>

        <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}