"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ayesha Khan",
    review:
      "Amazing Quality. The fabric and stitching are absolutely premium. Loved my outfit!",
  },
  {
    name: "Sana Ali",
    review:
      "Fast Delivery and beautiful packaging. The dress looks even better in real.",
  },
  {
    name: "Maham Noor",
    review:
      "Elegant designs with perfect finishing. Highly recommended for luxury fashion.",
  },
];


export default function CustomerReviews() {
  return (
    <section className="py-20 bg-gray-50 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">


        {/* Heading */}
        <motion.div
          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.6
          }}

          viewport={{
            once:true
          }}

          className="text-center mb-14"
        >

          <h2 className="
          text-4xl
          md:text-5xl
         font-semibold
          text-gray-900
          ">
            Customer Reviews
          </h2>

          <p className="
          mt-4
          text-gray-500
          ">
            What our customers say about our luxury collection
          </p>

        </motion.div>



        {/* Reviews */}
        <div className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-8
        ">


          {reviews.map((item,index)=>(

            <motion.div

            key={index}

            initial={{
              opacity:0,
              y:60
            }}

            whileInView={{
              opacity:1,
              y:0
            }}

            transition={{
              duration:0.5,
              delay:index * 0.2
            }}

            viewport={{
              once:true
            }}

            whileHover={{
              y:-10
            }}

            className="
            relative
            bg-white
            rounded-3xl
            p-8
            shadow-lg
            hover:shadow-2xl
            transition-all
            duration-500
            "
            >


              {/* Quote Icon */}
              <div className="
              absolute
              top-5
              right-6
              text-yellow-400/30
              ">
                <Quote size={45}/>
              </div>



              {/* Stars */}
              <div className="
              flex
              gap-1
              mb-6
              ">

                {[1,2,3,4,5].map((star)=>(

                  <motion.div
                  key={star}
                  animate={{
                    scale:[1,1.2,1]
                  }}

                  transition={{
                    duration:2,
                    repeat:Infinity,
                    delay:star*0.1
                  }}
                  >

                    <Star
                    size={22}
                    fill="currentColor"
                    className="text-yellow-500"
                    />

                  </motion.div>

                ))}

              </div>



              {/* Review */}
              <p className="
              text-gray-600
              leading-7
              italic
              mb-6
              ">
                "{item.review}"
              </p>



              {/* Customer */}
              <div className="
              flex
              items-center
              gap-4
              ">

                <div className="
                w-12
                h-12
                rounded-full
                bg-gradient-to-br
                from-yellow-400
                to-yellow-600
                flex
                items-center
                justify-center
                text-white
                font-bold
                ">
                  {item.name.charAt(0)}
                </div>


                <div>

                  <h4 className="
                  font-semibold
                  text-gray-900
                  ">
                    {item.name}
                  </h4>

                  <span className="
                  text-sm
                  text-gray-500
                  ">
                    Verified Customer
                  </span>

                </div>


              </div>


            </motion.div>

          ))}


        </div>


      </div>

    </section>
  );
}