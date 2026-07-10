"use client";

import Image from "next/image";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";

const bestSellers = [
  {
    id: 1,
    name: "Premium Silk Dress",
    image: "/images/dress1.png",
    price: "Rs. 8,999",
    rating: 5,
  },
  {
    id: 2,
    name: "Luxury Embroidered Suit",
    image: "/images/dress2.png",
    price: "Rs. 12,999",
    rating: 5,
  },
  {
    id: 3,
    name: "Elegant Evening Wear",
    image: "/images/dress3.png",
    price: "Rs. 10,999",
    rating: 4,
  },
  {
    id: 4,
    name: "Royal Chiffon Collection",
    image: "/images/dress4.png",
    price: "Rs. 9,499",
    rating: 5,
  },
];


export default function BestSellers() {
  return (
    <section className="py-20 bg-[#faf8f5]">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="
          uppercase
          tracking-[5px]
          text-sm
          text-[#b08b57]
          ">
          Our Collection
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-semibold
          text-gray-900
          mt-3
          ">
           Best Sellers
          </h2>


          <p className="
          text-gray-500
          mt-4
          ">
           Most loved pieces from our premium collection.
          </p>

        </div>

       



        {/* Products */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">


          {bestSellers.map((product,index)=>(


            <motion.div
            key={product.id}
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{delay:index*0.1}}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition"
            >


              {/* Badge */}

              <span className="absolute top-4 left-4 z-10 bg-black text-white text-xs px-4 py-2 rounded-full">
                Best Seller
              </span>



              {/* Wishlist */}

              <button className="absolute right-4 top-4 z-10 bg-white p-2 rounded-full shadow">
                <Heart size={18}/>
              </button>



              {/* Image */}

              <div className="relative h-[420px] overflow-hidden">

                <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
                />

              </div>



              {/* Content */}

              <div className="p-5">


                <div className="flex gap-1 mb-3">

                  {
                    Array.from({length:product.rating}).map((_,i)=>(
                      <Star
                      key={i}
                      size={15}
                      fill="currentColor"
                      className="text-yellow-500"
                      />
                    ))
                  }

                </div>


                <h3 className="text-lg font-medium">
                  {product.name}
                </h3>


                <p className="text-xl font-semibold mt-2">
                  {product.price}
                </p>



                <button
                className="
                mt-5 w-full
                flex items-center
                justify-center gap-2
                bg-black text-white
                py-3 rounded-full
                hover:bg-gray-800
                transition
                "
                >

                <ShoppingBag size={18}/>
                Add To Cart

                </button>


              </div>


            </motion.div>


          ))}


        </div>


      </div>


    </section>
  );
}