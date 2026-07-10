"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/images/insta1.png",
  "/images/insta2.png",
  "/images/insta3.png",
  "/images/insta4.png",
  "/images/insta5.png",
  "/images/insta6.png",
];


export default function InstagramGallery(){

return (

<section className="py-20 bg-white">

<div className="max-w-7xl mx-auto px-6">


<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6}}
viewport={{once:true}}
className="text-center mb-12"
>

<p className="text-yellow-600 tracking-[5px] text-sm">
FOLLOW US
</p>

<h2 className="
text-4xl
md:text-5xl
font-semibold
mt-3
">
Instagram Gallery
</h2>

<p className="text-gray-500 mt-4">
Latest fashion posts & luxury inspirations
</p>

</motion.div>



<div className="
grid
grid-cols-2
md:grid-cols-3
lg:grid-cols-6
gap-4
">


{images.map((img,index)=>(

<motion.div

key={index}

initial={{
opacity:0,
scale:.8
}}

whileInView={{
opacity:1,
scale:1
}}

transition={{
delay:index*.1
}}

whileHover={{
scale:1.05
}}

className="
relative
h-48
rounded-2xl
overflow-hidden
group
"
>


<Image
src={img}
alt="Instagram Fashion"
fill
className="
object-cover
group-hover:scale-110
transition
duration-500
"
/>


<div className="
absolute
inset-0
bg-black/30
opacity-0
group-hover:opacity-100
transition
"/>


</motion.div>


))}


</div>


</div>

</section>

)

}