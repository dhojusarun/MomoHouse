import React from "react";
import platter from "../../assets/images/platter.png";
import Button from "../Common/Button";
import { FaRegCirclePlay } from "react-icons/fa6";

function ServiceImage() {
  return (
    <div className="bg-white">
      <div
        className="bg-cover h-150 p-10 mt-10"
        style={{ backgroundImage: `url(${platter})` }}
      >
        <div className="text-white mt-50 p-30 space-y-3.5">
          <h1 className="text-5xl font-bold">Dine with Us</h1>
          <p className="text-2xl">
            Enjoy our momos in the comfort of your own home with our delivery
            services
          </p>
          <div className="relative  pt-5">
            <Button color="green">
              <FaRegCirclePlay size={25} />
              Watch the video
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceImage;
