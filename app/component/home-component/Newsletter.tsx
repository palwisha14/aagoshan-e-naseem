"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function Newsletter() {

return (

<section
className="
relative
w-full
py-20
bg-cover
bg-center
"
style={{
backgroundImage:
"linear-gradient(rgba(255, 255, 255, 0.85), rgb(3 3 3 / 85%)), url(/images/Newsletter.jfif)"
}}
>


<div className="
max-w-5xl
mx-auto
px-6
text-center
relative
z-10
">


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
duration:.7
}}

viewport={{
once:true
}}

>


<Mail
className="
mx-auto
text-yellow-600
mb-5
"
size={45}
/>


<h2 className="
text-4xl
md:text-5xl
font-semibold
text-gray-900
">

Join Our Newsletter

</h2>


<p className="
text-gray-600
mt-4
">

Subscribe for latest collections,
exclusive offers and fashion updates.

</p>



<div className="
mt-8
flex
flex-col
sm:flex-row
gap-4
max-w-xl
mx-auto
">


<input

type="email"

placeholder="Enter your email"

className="
flex-1
px-6
py-4
rounded-full
border
border-gray-200
outline-none
focus:ring-2
focus:ring-yellow-400
bg-white/90
"

/>


<button

className="
px-8
py-4
rounded-full
bg-black
text-white
hover:bg-yellow-600
transition
"

>

Subscribe

</button>


</div>


</motion.div>


</div>


</section>

)

}