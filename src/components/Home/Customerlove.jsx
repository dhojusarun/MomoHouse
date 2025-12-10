import React from 'react'
import customer from '../../assets/images/customer.png'
import Button from "../Common/Button";

function Customerlove() {
  return (
    <div className='bg-white flex gap-x-8 justify-space-around p-10'>
      <div>
        <img src={customer} alt="" className='w-[180vh]'/>
      </div>

      <div className='items-center mt-18 space-y-6'>
        <h1 className='font-medium text-3xl flex gap-2 justify-center'>Why Customers <span className="text-orange-500">Love Us</span> </h1> 
        <p>Customers love us because we focus on delivering a smooth, reliable, and high-quality experience from start to finish. We take time to understand their needs and provide solutions that are simple, effective, and easy to use. Our dedication to maintaining transparency, offering timely updates, and ensuring consistent performance makes customers feel confident and valued. Every feature we build and every service we offer is designed to make their journey easier and more enjoyable.In addition to great service, customers appreciate our friendly support and commitment to excellence. We respond quickly, fix issues with care, and always look for ways to improve based on their feedback. Our team believes in building strong, long-term relationships. </p>
        <Button
          data={{ color: "#0C6967", text: "Explore Our Story" }}
        />
      </div>
    </div>
  )
}

export default Customerlove