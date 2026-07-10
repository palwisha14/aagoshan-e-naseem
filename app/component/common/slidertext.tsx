"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    id: "luxury",
    image: "/images/hero1.jfif",
    title: "Luxury Redefined",
    subtitle: "Experience timeless fashion crafted with elegance",
  },

  {
    id: "elegance",
    image: "/images/hero2.png",
    title: "Elegance In Every Detail",
    subtitle: "Premium collections designed for modern style",
  },

  {
    id: "naseem",
    image: "/images/hero3.png",
    title: "Aaghosh-e-Naseem",
    subtitle: "Where tradition meets luxury fashion",
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        speed={1200}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => {
          setActive(swiper.realIndex);
        }}
        className="h-screen w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-screen w-full">
              {/* Background Image Animation */}

              <motion.div
               key={`${slide.id}-image`}
                initial={{
                  scale: 1,
                }}
                animate={{
                  scale: 1.12,
                }}
                transition={{
                  duration: 5,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority
                  className="object-cover"
                />
              </motion.div>

              {/* Dark Overlay */}

              <div
                className="
                  absolute 
                  inset-0 
                  bg-black/50
                "
              />

              {/* Animated Content */}

              {active === index && (
                <motion.div
                 key={`${slide.id}-content`}
                  initial={{
                    opacity: 0,
                    y: 70,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 1,
                    ease: "easeOut",
                  }}
                  className="
                        absolute
                        inset-0
                        flex
                        flex-col
                        items-center
                        justify-center
                        text-center
                        px-5
                      "
                >
                  <motion.h1
                    initial={{
                      opacity: 0,
                      y: 30,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.2,
                      duration: 0.8,
                    }}
                    className="
                          text-white
                          text-4xl
                          md:text-7xl
                          font-bold
                          tracking-wide
                          max-w-5xl
                        "
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.4,
                      duration: 0.8,
                    }}
                    className="
                          mt-6
                          text-[#C9A227]
                          text-lg
                          md:text-2xl
                        "
                  >
                    {slide.subtitle}
                  </motion.p>

                  <motion.button
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{
                      delay: 0.6,
                      duration: 0.6,
                    }}
                    className="
                          mt-10
                          bg-[#C9A227]
                          hover:bg-[#b08d1e]
                          text-white
                          px-10
                          py-4
                          rounded-full
                          text-lg
                          transition
                        "
                  >
                    Explore Collection
                  </motion.button>
                </motion.div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
