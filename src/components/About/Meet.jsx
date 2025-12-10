import React from "react";
import headchef from "../../assets/images/headchef.png";
import assistantchef from "../../assets/images/assistantchef.png";
import assistchef from "../../assets/images/assistchef.png";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { IoArrowForwardCircleOutline } from "react-icons/io5";

function Meet() {
  return (
    <div className="p-8 bg-white">
      <h1 className="text-3xl font-bold text-center">
        Meet The <span className="text-orange-500">Team</span>
      </h1>
      <h1 className="text-[#0C6967] font-bold text-2xl text-center">
        Our talented team members who delivers only the best results
      </h1>

      <div className="flex justify-evenly p-10 m-auto">
        <div>
          <img className="h-128" 
          src={headchef} alt="" />
        </div>
        <div>
          <img src={assistantchef} alt="" />
        </div>
        <div>
          <img src={assistchef} alt="" />
        </div>
      </div>

      <div className="flex justify-between ml-30 mr-30">
        <div>
          <h1 className="text-md">
            <span className="font-bold text-2xl">01</span>/05
          </h1>
        </div>
        <div className="flex">
          <IoArrowBackCircleOutline size={35} />
          <IoArrowForwardCircleOutline size={35} />
        </div>
      </div>
    </div>
  );
}

export default Meet;
