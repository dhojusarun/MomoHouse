import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import Nepal from '../../assets/images/Nepal.png'
function Touch() {
  return (
    <div className="bg-white p-10">
      <div className="bg-white text-center">
        <div className="flex space-x-2 justify-center">
          <h1 className="font-bold text-2xl  gap-2 ">Get </h1>
          <h1 className="font-bold text-2xl text-orange-500">In Touch</h1>
        </div>
        <p className="text-[#0C6967] text-2xl font-medium ">
          Our Friendly team would love to hear from you
        </p>
      </div>
<br />
      <div className="bg-white flex p-2 border items-center justify-center m-auto w-[850px] border-white  shadow shadow-gray-500 rounded-2xl">

        <div className="text-white bg-[#0C6967] rounded-2xl w-72  m-10 p-10">
          <h1 className="flex items-center gap-2">
            <FaLocationDot /> Our Address
          </h1> <br />
          <h1>Pandubazaar,Suryabinayak <br />Bagmati,Nepal</h1> <br />
          <h1 className="flex items-center gap-2">
            {" "}
            <FaPhoneAlt /> Our Contacts
          </h1> <br />
          <div className="flex gap-8">
            <div>
              <h1>Mobile</h1>
              <p>9805689789</p>
              <p>9841275897</p>
            </div>
            <div>
              <h1>Landline</h1>
              <p>01-4783972</p>
            </div>
          </div>
          <br />
          <h1 className="flex items-center gap-2 ">
            {" "}
            <FaClock />
            Our Service Time
          </h1> <br />
          <div className="flex gap-8">
            <div>
              <h1>MON - FRI</h1>
              <p>10 am - 8 pm</p>
            </div>
            <div>
              <h1>SAT - SUN</h1>
              <p>Closed</p>
            </div>
          </div> 
          <br />
          <h1 className="font-medium">Get in touch in social networks</h1> <br />
          <div className="flex gap-3">
            <NavLink to="https://www.facebook.com/" className="rounded-full">   
              <FaFacebook size={20} />
            </NavLink>
            <NavLink to="https://www.tiktok.com/en/" className="rounded-full">
              <FaTiktok size={20} />
            </NavLink>
            <NavLink to="https://www.instagram.com/" className="rounded-full">
              <FaInstagram size={20} />
            </NavLink>
          </div>
        </div>



       <div className="w-96 p-6  bg-white rounded-2xl shadow">
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="mb-1 text-gray-700">First Name</label>
          <input
            type="text"
            className="w-full p-3 border rounded-xl "
          />
        </div>

        <div>
          <label className=" mb-1 text-gray-700">Last Name</label>
          <input
            type="text"
            className="w-full p-3 border rounded-xl "
          />
        </div>
      </div>

      {/* Email */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">Email</label>
        <input
          type="email"
          className="w-full p-3 border rounded-xl "
        />
      </div>

      {/* Select */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">What can we do for you</label>
        <select className="w-full p-3 border rounded-xl ">
          <option>Choose</option>
          <option>Support</option>
          <option>Service</option>
          <option>Feedback</option>
        </select>
      </div>

      {/* Phone Number */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">Phone Number</label>
        <div className="flex">
          <div className="flex items-center p-3 border rounded-l-xl bg-gray-100">
           <button className="flex mr-5"> <img src={Nepal} alt=""/>+977  </button>
          </div> 
          <input
            type="number"
            className="w-full p-2 border rounded-r-xl "
          />
        </div>
      </div>

      {/* Message */}
      <div className="mt-4">
        <label className=" mb-1 text-gray-700">Message</label>
        <textarea
          rows="5"
          className="w-full p-3 border rounded-xl"
        ></textarea>
      </div>

      {/* Button */}
      <div className="mt-6">
        <button className="w-full md:w-auto px-10 py-3 bg-orange-600 text-white rounded-full hover:bg-orange-700 ">
          Send Message
        </button>
      </div>
    </div>


      </div>
    </div>
  );
}

export default Touch;