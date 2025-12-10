import React from "react";
import logo from "../assets/images/logo.png";
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { AiFillTwitterCircle } from "react-icons/ai";
import { FaYoutube } from "react-icons/fa";

import { NavLink } from "react-router-dom";
function Footer() {
  return (
    <footer className="bg-white text-[#6B788E] p-12 text-center italic">
      <div className="flex justify-evenly p-10">
        <div>
          <NavLink to="/" className="flex items-center  gap-2">
            <img src={logo} alt="" />
            <h1 className="text-[#0C6967]  font-bold">momos</h1>
          </NavLink>
          <p className="text-[#6B788E] font-medium w-60 text-justify">
            {" "}
            Lorem ipsum dolor sit amet consectetur. Elitsem tempor egestas
            molestie. Volutpat quis egestas porttitor turpis sit in. Lorem nunc
            nullam morbi urna amet suspendisse nullam ac vivamus.
          </p>
        </div>

        <div>
          <h1 className="text-[#0C6967] font-bold text-justify ">momos</h1>
          <ul className="font-medium text-justify ">
            <li>About Us</li>
            <li>Our Menu</li>
            <li>Our Services</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h1 className="text-[#0C6967] font-bold text-justify ">Legals</h1>
          <ul className="font-medium text-justify ">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Supports</li>
          </ul>
        </div>

        <div>
          <h1 className="text-[#0C6967] font-bold text-justify ">Follow Us</h1>{" "}
          <br />
          <div className="flex gap-2">
            <FaFacebook size={25} />
            <TiSocialLinkedinCircular size={25} />
            <AiFillTwitterCircle size={25} />
          </div>{" "}
          <br />
          <div className="flex gap-2">
            <FaTiktok size={25} />
            <FaInstagram size={25} />
            <FaYoutube size={25} />
          </div>
        </div>
      </div>
      <hr />
      <h1 className="pt-6">
        Copyright ©2023 Everest Momo Pvt Ltd. All Rights Reserved.
      </h1>
    </footer>
  );
}

export default Footer;
