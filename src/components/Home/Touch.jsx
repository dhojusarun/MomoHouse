import React, { useState } from "react";
import { FaLocationDot, FaClock } from "react-icons/fa6";
import { FaPhoneAlt, FaFacebook, FaTiktok, FaInstagram } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import nepal from "../../assets/images/Nepal.png"
import { Bounce, toast } from "react-toastify";

function Touch() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    service: "",
    phone: "",
    message: "",
  });

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      toast.warn("Plz fill all required fields!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      return;
    }

    console.log("Form Data:", formData);
    toast.success("Sent Messages Sucessfully", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });

    // reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      service: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="bg-white p-10">
      {/* Heading */}
      <div className="text-center">
        <div className="flex space-x-2 justify-center">
          <h1 className="font-bold text-2xl">Get</h1>
          <h1 className="font-bold text-2xl text-orange-500">In Touch</h1>
        </div>
        <p className="text-[#0C6967] text-2xl font-medium">
          Our Friendly team would love to hear from you
        </p>
      </div>

      <br />

      <div className="flex p-2 items-center justify-center m-auto w-[850px] shadow shadow-gray-500 rounded-2xl">
        {/* Left Info Card */}
        <div className="text-white bg-[#0C6967] rounded-2xl w-72 m-10 p-10">
          <h1 className="flex items-center gap-2">
            <FaLocationDot /> Our Address
          </h1>
          <br />
          <p>
            Jhaukhel, Bhaktapur
            <br />
            Bagmati, Nepal
          </p>

          <br />
          <h1 className="flex items-center gap-2">
            <FaPhoneAlt /> Our Contacts
          </h1>
          <br />
          <p>Mobile: 9805689789, 9841275897</p>
          <p>Landline: 01-4783972</p>

          <br />
          <h1 className="flex items-center gap-2">
            <FaClock /> Our Service Time
          </h1>
          <br />
          <p>Mon - Fri: 10 am - 8 pm</p>
          <p>Sat - Sun: Closed</p>

          <br />
          <h1 className="font-medium">Get in touch in social networks</h1>
          <br />
          <div className="flex gap-3">
            <NavLink to="https://www.facebook.com/">
              <FaFacebook size={20} />
            </NavLink>
            <NavLink to="https://www.tiktok.com/en/">
              <FaTiktok size={20} />
            </NavLink>
            <NavLink to="https://www.instagram.com/">
              <FaInstagram size={20} />
            </NavLink>
          </div>
        </div>

        {/* Right Form */}
        <form
          className="w-96 p-6 bg-white rounded-2xl shadow"
          onSubmit={handleSubmit}
        >
          {/* Names */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="p-3 border rounded-xl"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="p-3 border rounded-xl"
            />
          </div>

          {/* Email */}
          <div className="mt-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            />
          </div>

          {/* Select */}
          <div className="mt-4">
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            >
              <option value="">Choose</option>
              <option value="Support">Support</option>
              <option value="Service">Service</option>
              <option value="Feedback">Feedback</option>
            </select>
          </div>

          {/* Phone */}
          <div className="mt-4 flex">
            <div className="flex items-center p-4 border rounded-l-xl bg-gray-100">
              <img src={nepal} alt="" className="w-5 mr-1" /> +977
            </div>
            <input
              type="number"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border rounded-r-xl"
            />
          </div>

          {/* Message */}
          <div className="mt-4">
            <textarea
              rows="4"
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border rounded-xl"
            ></textarea>
          </div>

          {/* Button */}
          <div className="mt-6">
            <button
              type="submit"
              className="w-full px-10 py-3 bg-orange-600 text-white rounded-full hover:bg-orange-700"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Touch;