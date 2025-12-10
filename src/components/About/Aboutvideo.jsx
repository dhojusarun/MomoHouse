import React from "react";
import aboutvideo from "../../assets/images/aboutvideo.jpg";
import { FaRegPlayCircle } from "react-icons/fa";
function Aboutvideo() {
  return (
    <div>
      <div
        className="w-full bg-cover h-[80vh] pl-45 space-y-2"
        style={{ backgroundImage: `url(${aboutvideo})` }}
      >
        <div>
          <h1 className="text-4xl font-bold text-white pt-[30%] ">
            Process behind the making
          </h1>
          <p className=" font-bold text-white ">
            See how we make momos that you like from only the best ingredients
          </p>{" "}
          <br />
          <h1 className=" flex gap-2 rounded-full bg-[#0C6967] p-2 h-10  w-44 text-white ">
            <FaRegPlayCircle size={25} />
            Watch the video
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Aboutvideo;