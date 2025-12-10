import React from 'react'
import ceobg from "../../assets/images/ceobg.png"
import ceo from "../../assets/images/ceo.jpg"
import { RiDoubleQuotesL } from "react-icons/ri";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
function Ceo() {
  return (
    <div className='flex h-[80vh] space-y-6 '>
       <div className="w-[80%] h-[80vh] bg-cover relative p-35 space-y-2 text-white"
        style={{ backgroundImage: `url(${ceobg})` }}>
        <h1><RiDoubleQuotesL size={45} color='white'/></h1>
        <p>Momo is not just about sustenance, it's about bringing people together and creating memories. At our restaurant, we strive to create a warm and inviting atmosphere where our guests can enjoy delicious momo, great company, and unforgettable experiences</p> <br />
        <p className='font-bold text-4xl'>Marcus Schleifer</p>
        <p className='font-bold text-4xl'>CEO</p>
         <div className='flex absolute bottom-4 right-5 gap-x-2'>
                  <IoArrowBackCircleOutline size={35} />
                  <IoArrowForwardCircleOutline size={35} />
                </div>
       </div>

       <div className='w-[25%] '>
        <img src={ceo} alt="" className='h-[80vh]' />
       </div>
    </div>
  )
}

export default Ceo