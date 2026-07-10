"use client";

import Image from "next/image";

const categories = [
  {
    title: "Women's Collection",
    image: "/images/women.png",
  },
  {
    title: "Men's Collection",
    image: "/images/men.png",
  },
  {
    title: "Abayas",
    image: "/images/abaya.png",
  },
  {
    title: "Accessories",
    image: "/images/accessories.png",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="uppercase tracking-[4px] text-sm text-[#B58E5A]">
            Explore
          </span>

          <h2 className="text-4xl md:text-5xl font-semibold mt-3 text-gray-900">
            Featured Categories
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Discover timeless fashion crafted with elegance, luxury, and modern
            sophistication.
          </p>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl h-[420px] cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition" />

              <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                <h3 className="text-2xl font-semibold mb-3">
                  {item.title}
                </h3>

                <button className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition">
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}