"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="py-20 bg-white overflow-hidden">

      <div className="
      max-w-7xl
      mx-auto
      px-6
      grid
      grid-cols-1
      lg:grid-cols-2
      gap-12
      items-center
      ">


        {/* Image Side */}
        <motion.div

        initial={{
          opacity:0,
          x:-80
        }}

        whileInView={{
          opacity:1,
          x:0
        }}

        transition={{
          duration:0.8
        }}

        viewport={{
          once:true
        }}

        className="
        relative
        "
        >

          <div className="
          relative
          h-[450px]
          rounded-3xl
          overflow-hidden
          shadow-2xl
          ">

            <Image
              src="/images/brand-story.png"
              alt="Aaghosh-e-Naseem Brand Story"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="
              object-cover
              hover:scale-110
              transition
              duration-700
              "
            />

          </div>


          {/* Floating Box */}

          <motion.div
          animate={{
            y:[0,-15,0]
          }}

          transition={{
            duration:4,
            repeat:Infinity
          }}

          className="
          absolute
          -bottom-6
          -right-6
          bg-yellow-500
          text-white
          rounded-2xl
          px-8
          py-6
          shadow-xl
          "
          >

            <p className="
            text-3xl
            font-serif
            font-bold
            ">
              Since
            </p>

            <p className="
            text-xl
            ">
              2026
            </p>

          </motion.div>


        </motion.div>





        {/* Content Side */}

        <motion.div

        initial={{
          opacity:0,
          x:80
        }}

        whileInView={{
          opacity:1,
          x:0
        }}

        transition={{
          duration:0.8
        }}

        viewport={{
          once:true
        }}

        >

          <p className="
          uppercase
          tracking-[5px]
          text-yellow-600
          text-sm
          mb-4
          ">
            Our Story
          </p>


          <h2 className="
          text-4xl
          md:text-5xl
          font-semibold
          text-gray-900
          leading-tight
          ">
            Elegance Crafted
            <br/>
            With Passion
          </h2>



          <p className="
          mt-6
          text-gray-600
          leading-8
          text-lg
          ">
            At Aaghosh-e-Naseem, we believe fashion is more than clothing—
            it's confidence and elegance. Every design is created with
            premium fabrics, timeless details, and a passion for modern
            luxury fashion.
          </p>



          <p className="
          mt-4
          text-gray-600
          leading-8
          ">
            Our collection celebrates grace, individuality, and the beauty
            of every woman.
          </p>



          <motion.button

          whileHover={{
            scale:1.05
          }}

          whileTap={{
            scale:0.95
          }}

          className="
          mt-8
          flex
          items-center
          gap-3
          bg-black
          text-white
          px-8
          py-4
          rounded-full
          hover:bg-yellow-600
          transition
          duration-300
          "
          >

            Read More

            <ArrowRight size={20}/>

          </motion.button>


        </motion.div>


      </div>

    </section>
  );
}