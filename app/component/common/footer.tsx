"use client";

import Image from "next/image";

import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaTiktok,
} from "react-icons/fa";


export default function Footer() {

  return (

    <footer className="
    bg-black
    text-white
    pt-16
    pb-8
    ">


      <div className="
      max-w-7xl
      mx-auto
      px-6
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-4
      gap-10
      ">


        {/* Brand About */}

        <div>


          <Image
            src="/images/logo1.png"
            alt="Aaghosh-e-Naseem Logo"
            width={180}
            height={80}
            className="
            object-contain
            mb-5
            "
          />


          <p className="
          text-gray-400
          leading-7
          ">
            Luxury fashion designed with elegance,
            confidence and timeless beauty.
            Discover premium outfits crafted
            for every special moment.
          </p>


          {/* Social Icons */}

          <div className="
          flex
          gap-4
          mt-6
          ">


            <a
              href="#"
              className="
              w-10
              h-10
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
              hover:bg-yellow-500
              hover:text-black
              transition
              duration-300
              "
            >
              <FaInstagram size={20}/>
            </a>


            <a
              href="#"
              className="
              w-10
              h-10
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
              hover:bg-yellow-500
              hover:text-black
              transition
              duration-300
              "
            >
              <FaFacebookF size={20}/>
            </a>


            <a
              href="#"
              className="
              w-10
              h-10
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
              hover:bg-yellow-500
              hover:text-black
              transition
              duration-300
              "
            >
              <FaTiktok size={20}/>
            </a>


            <a
              href="#"
              className="
              w-10
              h-10
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
              hover:bg-yellow-500
              hover:text-black
              transition
              duration-300
              "
            >
              <FaPinterestP size={20}/>
            </a>


          </div>


        </div>





        {/* Shop */}

        <div>

          <h4 className="
          text-xl
          font-semibold
          mb-5
          ">
            Shop
          </h4>


          <ul className="
          space-y-3
          text-gray-400
          ">

            <li className="hover:text-yellow-400 cursor-pointer">
              New Collection
            </li>

            <li className="hover:text-yellow-400 cursor-pointer">
              Women Dresses
            </li>

            <li className="hover:text-yellow-400 cursor-pointer">
              Best Sellers
            </li>

            <li className="hover:text-yellow-400 cursor-pointer">
              Summer Collection
            </li>

          </ul>

        </div>






        {/* Contact */}

        <div>

          <h4 className="
          text-xl
          font-semibold
          mb-5
          ">
            Contact
          </h4>


          <ul className="
          space-y-3
          text-gray-400
          ">

            <li>
              Email: info@aaghoshnaseem.com
            </li>

            <li>
              Phone: +92 300 0000000
            </li>

            <li>
              Lahore, Pakistan
            </li>

          </ul>


        </div>






        {/* Information */}

        <div>

          <h4 className="
          text-xl
          font-semibold
          mb-5
          ">
            Information
          </h4>


          <ul className="
          space-y-3
          text-gray-400
          ">


            <li className="hover:text-yellow-400 cursor-pointer">
              About Us
            </li>


            <li className="hover:text-yellow-400 cursor-pointer">
              Privacy Policy
            </li>


            <li className="hover:text-yellow-400 cursor-pointer">
              Terms & Conditions
            </li>


            <li className="hover:text-yellow-400 cursor-pointer">
              Return Policy
            </li>


          </ul>


        </div>


      </div>






      {/* Bottom */}

      <div className="
      max-w-7xl
      mx-auto
      px-6
      border-t
      border-gray-800
      mt-12
      pt-6
      text-center
      text-gray-500
      text-sm
      ">

        © 2026 Aaghosh-e-Naseem.
        All Rights Reserved.

      </div>



    </footer>

  );

}