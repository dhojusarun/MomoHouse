import React from "react";
import QRcode from "../../assets/images/QRcode.png";
import { FaMobileAlt } from "react-icons/fa";
function MenuHero() {
  return (
    <>
      <div className="space-y-6">
        <h1 className="text-5xl italic text-center text-[#0C6967]">Our Menu</h1>
        <p className="text-center text-3xl font-bold">
          <span className="text-[#D95103]">
            Our menu is more than just momos,
          </span>
          <br />
          with a variety of dishes to cater to all tastes and preferences.
        </p>
      </div>
      <div>
        <div className="text-center mt-10">
          <h1 className="text-3xl font-bold text-[#0C6967]">
            Scan the QR Code
          </h1>
          <p className="text-xl">You can also check about the service</p>
          <div className="mt-5">
            <img className="m-auto" src={QRcode} alt="" width="150px " />
            <p className="flex justify-center items-center font-bold uppercase">
              <span className="text-[#D95103] font-bold uppercase">Scan</span>
              Me!
              <FaMobileAlt size={25} />
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default MenuHero;
