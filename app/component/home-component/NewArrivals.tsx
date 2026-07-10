"use client";

import Image from "next/image";
import { Heart, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";


const products = [
  {
    id: 1,
    name: "Luxury Embroidered Abaya",
    price: "Rs. 12,999",
    image: "/images/abaya1.png",
    badge: "New",
  },
  {
    id: 2,
    name: "Premium Silk Dress",
    price: "Rs. 15,999",
    image: "/images/dress1.png",
    badge: "Latest",
  },
  {
    id: 3,
    name: "Classic Men's Kurta",
    price: "Rs. 8,999",
    image: "/images/kurta.png",
    badge: "Trending",
  },
  {
    id: 4,
    name: "Luxury Hand Bag",
    price: "Rs. 6,499",
    image: "/images/bag.png",
    badge: "New",
  },
  {
    id: 5,
    name: "Elegant Black Abaya",
    price: "Rs. 14,999",
    image: "/images/abaya2.png",
    badge: "Premium",
  },
];


export default function NewArrivals() {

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
            Latest Collection
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-semibold
          text-gray-900
          mt-3
          ">
            New Arrivals
          </h2>


          <p className="
          text-gray-500
          mt-4
          ">
            Explore our latest luxury fashion pieces
          </p>

        </div>



        {/* Slider */}

        <div className="relative">


          <Swiper

            modules={[Navigation, Autoplay]}

            navigation={{
              nextEl: ".arrival-next",
              prevEl: ".arrival-prev",
            }}

            autoplay={{
              delay: 3000,
              disableOnInteraction:false,
            }}

            loop={true}

            spaceBetween={25}


            breakpoints={{

              320:{
                slidesPerView:1,
              },

              640:{
                slidesPerView:2,
              },

              1024:{
                slidesPerView:3,
              },

              1280:{
                slidesPerView:4,
              },

            }}

          >



            {
              products.map((product)=>(

                <SwiperSlide key={product.id}>


                  <div className="
                  bg-white
                  rounded-2xl
                  overflow-hidden
                  group
                  shadow-sm
                  hover:shadow-xl
                  transition
                  duration-300
                  ">



                    {/* Product Image */}

                    <div className="
                    relative
                    h-[360px]
                    overflow-hidden
                    ">


                      <Image

                        src={product.image}

                        alt={product.name}

                        fill

                        className="
                        object-cover
                        group-hover:scale-110
                        transition
                        duration-700
                        "

                      />



                      {/* Badge */}

                      <span className="
                      absolute
                      top-4
                      left-4
                      bg-black
                      text-white
                      text-xs
                      px-4
                      py-2
                      rounded-full
                      ">

                        {product.badge}

                      </span>




                      {/* Wishlist */}

                      <button className="
                      absolute
                      right-4
                      top-4
                      bg-white
                      w-10
                      h-10
                      rounded-full
                      flex
                      items-center
                      justify-center
                      shadow
                      hover:text-red-500
                      transition
                      ">

                        <Heart size={20}/>

                      </button>



                    </div>





                    {/* Product Info */}

                    <div className="p-5">


                      <h3 className="
                      text-lg
                      font-medium
                      text-gray-900
                      ">

                        {product.name}

                      </h3>



                      <p className="
                      text-[#b08b57]
                      font-semibold
                      mt-2
                      ">

                        {product.price}

                      </p>




                      <button className="
                      mt-5
                      w-full
                      bg-black
                      text-white
                      py-3
                      rounded-full
                      flex
                      items-center
                      justify-center
                      gap-2
                      hover:bg-[#b08b57]
                      transition
                      ">


                        <ShoppingBag size={18}/>

                        Add To Cart


                      </button>



                    </div>



                  </div>



                </SwiperSlide>


              ))
            }



          </Swiper>




          {/* Left Arrow */}

          <button

          className="
          arrival-prev
          absolute
          left-[-20px]
          top-1/2
          -translate-y-1/2
          z-10
          bg-white
          shadow-lg
          w-12
          h-12
          rounded-full
          flex
          items-center
          justify-center
          hover:bg-black
          hover:text-white
          transition
          "

          >

            <ChevronLeft size={24}/>

          </button>





          {/* Right Arrow */}

          <button

          className="
          arrival-next
          absolute
          right-[-20px]
          top-1/2
          -translate-y-1/2
          z-10
          bg-white
          shadow-lg
          w-12
          h-12
          rounded-full
          flex
          items-center
          justify-center
          hover:bg-black
          hover:text-white
          transition
          "

          >

            <ChevronRight size={24}/>

          </button>



        </div>


      </div>


    </section>

  );
}