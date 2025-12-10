import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";
function ContactHero() {
  return (
    <div className="bg-white">
      <h1 className="text-[#0C6967] italic font-medium text-2xl text-center p-4">
        Our Contact
      </h1>
      <br />
      <p className="text-[#6B788E] text-center p-2">GET IN TOUCH</p>
      <h1 className="font-bold text-2xl text-orange-500 flex justify-center gap-2 ">
        Our Friendly Team
        <span className="font-bold text-2xl text-black ">
          would love to hear from you
        </span>
      </h1>

      <div className="flex gap-6 justify-center p-10 font-medium">
        <div className="rounded-2xl shadow-2xl shadow-gray-500 p-3">
          <h1 className="flex items-center gap-2">
            <FaLocationDot color="#D95103" /> Location
          </h1>
          <br />
          <h1>
            Jhaukhel-2
            <br />
            Bhaktapur,Bagmati,Nepal
          </h1>
          <br />
          <h1 className="flex items-center gap-2"></h1>
        </div>

        <div className="rounded-2xl shadow-2xl shadow-gray-500 p-3">
          <h1 className="flex items-center gap-2"><FaPhoneAlt color="#D95103" /> Phone</h1><br />
          <div className="flex gap-6">
            <h1 className="text-[#0C6967] font-medium flex">Mobile:</h1>
            <p>(+977) 980 5689789</p>
          </div>
           <p className="ml-20">(+977) 9841 275897</p>
          <br />
          <div className="flex gap-6">
            <h1 className="text-[#0C6967] font-medium">Tel:</h1>
            <p>01-4783972</p>
          </div>        
        </div>

        <div className="rounded-2xl shadow-2xl shadow-gray-500 p-3">
            <h1 className="flex items-center gap-2"><FaClock color="#D95103" /> SERVICE TIME</h1><br />
          <div className="flex gap-6">
            <h1 className="text-[#0C6967] font-medium flex">MON - FRI</h1>
            <p>8 am - 8 pm</p> 
          </div>
          <br />
          <div className="flex gap-6">
            <h1 className="text-[#0C6967] font-medium">SAT - SUN</h1>
            <p>Closed</p>
          </div>   
        </div>
      </div>

      
    </div>
  );
}

export default ContactHero;