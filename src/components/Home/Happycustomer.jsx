import React from "react";
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import happycustomer from "../../assets/images/happycustomer.png";
function Happycustomer() {
  return (
    <div className="flex bg-white p-12 justify-evenly leading-8 ">
      <div className="mt-24 ">
        <h1 className="font-bold text-2xl flex gap-2">
          200+
          <span className="font-bold text-2xl text-orange-500">      
            Happy Customers
          </span>
        </h1>
        <p className="text-[#0C6967] font-medium">
          What our customers say about us
        </p>
        <br />
        <p className="font-medium text-[#252D43]">
          "Only the best momo you can find in the market are available here. <br /> Different
          Varieties and best momos to choose from this store. <br />
          Will be visiting again soon"
        </p>
        <br />
        <h1 className="font-bold text-2xl">Livia Dias</h1>
        <br />
        <div className="flex gap-4">
          <FaRegArrowAltCircleLeft size={25} />
          <FaRegArrowAltCircleRight size={25} />
        </div>
      </div>

      <div>
        <img src={happycustomer} alt="" width={"400px"} />
      </div>
    </div>
  );
}

export default Happycustomer;