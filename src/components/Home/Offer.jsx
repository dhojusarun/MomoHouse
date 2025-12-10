import React from "react";
import process from "../../assets/images/process.png";
import quality from "../../assets/images/quality.png";
import celebration from "../../assets/images/celebration.png";
import catering from "../../assets/images/catering.png";
import Button from "../Common/Button"
import { FaRegPlayCircle } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
function Offer() {
  return (
    <div className="space-y-8 bg-white">
      <div className="flex text-3xl font-medium text-center justify-center bg-white p-10 gap-2 ">
        <h1 className="text-orange-500">We Offer People </h1>
        <span>The Service They Want</span>
      </div>

      <div   style={{ backgroundImage: `url(${process}) `}} className="space-y-2 h-[680px]  bg-no-repeat bg-cover  bg-gradient-to-r from-white to-black">
        <h1 className="font-bold relative top-40 text-5xl text-white text-center">
          Process behind the making
        </h1>
        <p className=" relative top-50 text-2xl text-center text-white">
          See how only chefs cooks only the best momos
        </p>
        <h1 className=" relative top-50 m-auto flex gap-2 items-center rounded-full bg-[#0C6967] p-2 h-10 w-44 text-white">
          <FaRegPlayCircle size={25} />
          Watch the video
        </h1>
      </div>

      <div className="flex space-y-4 p-8 space-x-4 ">
        <div className="space-y-4 " >
          <img src={quality} alt="" width={"50px"} className="m-auto" /> <br />
          <h1 className="font-bold text-2xl text-center">Quality Food</h1>
          <p className="text-2xl ">Only the best food with top quality products and ingredients</p>
        </div>

        <div className="space-y-4">
          <img src={celebration} alt="" width={"50px"}  className="m-auto"/> <br />
          <h1 className="font-bold text-2xl text-center">Private Party</h1>
          <p className="text-2xl">Get the best food for all your private parties and gatherings</p>
        </div>

        <div className="space-y-4">
          <img src={catering} alt="" width={"50px"}  className="m-auto"/> <br />
          <h1 className="font-bold text-2xl text-center">Catering</h1>
          <p className="text-2xl">Get the best food for any occasions and gatherings</p>
        </div>
      </div>

      <div className="m-auto flex justify-center items-center">
        <Button 
          data={{ color: "#0C6967", text: "Explore Our Services", link: "/service" }}
          />
      </div>
    </div>
  );
}
6
export default Offer;