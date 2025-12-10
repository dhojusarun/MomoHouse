import React from "react";
import chef from "../../assets/images/chef.png";
function ServiceHome() {
  return (
    <div className="flex justify-around bg-white ">
      <div className=" mt-45 space-y-2">
        <h1 className="text-6xl italic">Our Services</h1> <br />
        <p className="text-2xl">KNOWING OUR CUSTOMERS NEEDS</p>
        <p className="font-bold text-2xl"><span className="text-[#D95103]">We're more than just momos.</span> <br />
        We're a full-service dining experience.</p>
      </div>
      <div>
        <img src={chef} alt="chef" width="494px" height="499px" />
      </div>
    </div>
  );
}



export default ServiceHome;
