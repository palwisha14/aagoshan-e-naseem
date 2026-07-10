"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function SummerCollectionBanner() {
  return (
    <section className="relative py-20 px-6 overflow-hidden">

      <div className="
        max-w-7xl
        mx-auto
        relative
        rounded-3xl
        overflow-hidden
        min-h-[450px]
        flex
        items-center
      ">

        {/* Background Image */}
        <Image
          src="/images/summer-banner.png"
          alt="Summer Collection"
          fill
          className="
          object-cover
          scale-105
          "
        />


        {/* Overlay */}
        <div className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black/70
          via-black/40
          to-transparent
        "/>


        {/* Content */}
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
          z-10
          max-w-xl
          text-white
          p-10
          md:p-16
          "
        >

          <motion.p
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            transition={{delay:0.3}}
            className="
            uppercase
            tracking-[5px]
            text-sm
            text-yellow-300
            mb-4
            "
          >
            New Arrival
          </motion.p>


          <h2 className="
            text-4xl
            md:text-6xl
            font-serif
            font-bold
            leading-tight
          ">
            Summer
            <br/>
            Collection 2026
          </h2>


          <p className="
            mt-5
            text-gray-200
            text-lg
          ">
            Discover elegant designs crafted with premium fabrics
            for your perfect summer style.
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
            bg-yellow-500
            hover:bg-yellow-600
            text-black
            font-semibold
            px-8
            py-4
            rounded-full
            transition
            shadow-xl
            "
          >

            Shop Collection

            <ArrowRight size={20}/>

          </motion.button>


        </motion.div>



        {/* Floating Circle */}
        <motion.div
          animate={{
            y:[0,-20,0]
          }}

          transition={{
            duration:4,
            repeat:Infinity
          }}

          className="
          absolute
          right-10
          top-10
          w-32
          h-32
          rounded-full
          bg-yellow-400/20
          blur-xl
          "
        />


      </div>

    </section>
  );
}