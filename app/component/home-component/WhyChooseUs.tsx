"use client";

import { motion } from "framer-motion";
import {
  Truck,
  CreditCard,
  RotateCcw,
  Star,
} from "lucide-react";

const features = [
  {
    title: "Free Shipping",
    description: "Enjoy free delivery across Pakistan on your orders.",
    icon: Truck,
  },
  {
    title: "Secure Payment",
    description: "100% safe and secure payment methods.",
    icon: CreditCard,
  },
  {
    title: "Easy Returns",
    description: "Hassle-free returns within our policy.",
    icon: RotateCcw,
  },
  {
    title: "Premium Quality",
    description: "Luxury fabrics with elegant finishing.",
    icon: Star,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">
            Why Choose Us
          </h2>

          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Experience elegance, trust and premium fashion crafted for you.
          </p>
        </motion.div>


        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{
                  once: true,
                }}

                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}

                className="
                group
                relative
                bg-white
                rounded-3xl
                p-8
                text-center
                border
                border-gray-100
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-500
                "
              >

                {/* Glow Effect */}
                <div
                  className="
                  absolute
                  inset-0
                  rounded-3xl
                  bg-gradient-to-r
                  from-yellow-100
                  via-transparent
                  to-yellow-100
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-500
                  "
                />


                {/* Icon */}
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}

                  className="
                  relative
                  mx-auto
                  mb-6
                  w-20
                  h-20
                  rounded-full
                  bg-gradient-to-br
                  from-yellow-400
                  to-yellow-600
                  flex
                  items-center
                  justify-center
                  text-white
                  shadow-xl
                  "
                >
                  <Icon size={38}/>
                </motion.div>


                <h3 className="
                relative
                text-xl
                font-semibold
                text-gray-900
                mb-3
                ">
                  {item.title}
                </h3>


                <p className="
                relative
                text-gray-500
                text-sm
                leading-6
                ">
                  {item.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}