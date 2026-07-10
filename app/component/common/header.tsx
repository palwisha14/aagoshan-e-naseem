"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Header() {

  const [open, setOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [shopOpen, setShopOpen] = useState<boolean>(false);


  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

    };


    window.addEventListener("scroll", handleScroll);


    return () => {
      window.removeEventListener("scroll", handleScroll);
    };


  }, []);



  return (
    <>


      {/* HEADER */}

      <header
        className={`
        fixed
        ${scrolled ? "top-0" : "top-10"}
        left-0
        w-full
        h-20
        z-50
        flex
        items-center
        justify-between
        px-6
        transition-all
        duration-500

        ${
          scrolled
          ? "bg-black/90 backdrop-blur-md shadow-xl"
          : "bg-transparent"
        }
        `}
      >


        {/* MENU BUTTON */}

        <button
          onClick={() => setOpen(true)}
          className="text-[#C9A227]"
        >
          <Menu size={32} />
        </button>





        {/* LOGO */}

        <div
          className="
          absolute
          left-1/2
          -translate-x-1/2
          "
        >

          <Image

            src="/images/logo1.png"

            alt="Aaghosh-e-Naseem Logo"

            width={150}

            height={70}

            className="object-contain"

            priority

          />

        </div>





        {/* CART */}

        <button
          className="
          bg-[#C9A227]
          text-white
          p-3
          rounded-full
          hover:scale-110
          transition
          "
        >

          <ShoppingCart size={22} />

        </button>



      </header>








      {/* OVERLAY */}

      {
        open && (

          <div

            onClick={() => setOpen(false)}

            className="
            fixed
            inset-0
            bg-black/60
            backdrop-blur-sm
            z-40
            "

          />

        )
      }








      {/* SIDEBAR */}

      <aside

        className={`
        fixed
        top-0
        left-0
        h-full
        w-80
        bg-gradient-to-b
        from-[#C9A227]
        to-[#8b6b10]
        text-white
        z-50
        transition-transform
        duration-500

        ${
          open
          ? "translate-x-0"
          : "-translate-x-full"
        }

        `}

      >




        {/* SIDEBAR HEADER */}

        <div

          className="
          flex
          justify-between
          items-center
          p-6
          border-b
          border-white/30
          "

        >

          <h2
            className="
            text-2xl
            font-semibold
            "
          >
            Menu
          </h2>



          <button
            onClick={() => setOpen(false)}
          >

            <X size={30}/>

          </button>


        </div>









        {/* MENU ITEMS */}

        <nav

          className="
          p-6
          space-y-5
          text-lg
          "

        >



          <a

            href="#"

            className="
            block
            hover:translate-x-2
            transition
            "

          >
            Home

          </a>







          {/* SHOP SUB MENU */}


          <div>


            <button

              onClick={() => setShopOpen(!shopOpen)}

              className="
              w-full
              flex
              justify-between
              items-center
              hover:translate-x-2
              transition
              "

            >

              Shop


              <ChevronDown

                size={20}

                className={`
                transition-transform
                ${
                  shopOpen
                  ? "rotate-180"
                  : ""
                }
                `}

              />


            </button>







            {

              shopOpen && (

                <div

                  className="
                  mt-4
                  ml-5
                  space-y-3
                  text-base
                  "

                >


                  <a

                    href="#"

                    className="
                    block
                    hover:text-black
                    transition
                    "

                  >
                    Men Collection

                  </a>



                  <a

                    href="#"

                    className="
                    block
                    hover:text-black
                    transition
                    "

                  >
                    Women Collection

                  </a>




                  <a

                    href="#"

                    className="
                    block
                    hover:text-black
                    transition
                    "

                  >
                    New Arrivals

                  </a>




                  <a

                    href="#"

                    className="
                    block
                    hover:text-black
                    transition
                    "

                  >
                    Sale

                  </a>



                </div>

              )

            }



          </div>








          <a

            href="#"

            className="
            block
            hover:translate-x-2
            transition
            "

          >
            Collection

          </a>







          <a

            href="#"

            className="
            block
            hover:translate-x-2
            transition
            "

          >
            About

          </a>






          <a

            href="#"

            className="
            block
            hover:translate-x-2
            transition
            "

          >
            Contact

          </a>





        </nav>




      </aside>



    </>
  );
} 