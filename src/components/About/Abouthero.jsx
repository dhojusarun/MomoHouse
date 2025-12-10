import React from "react";
import heroimage from '../../assets/images/heroimage.png'
function Abouthero() {
  return (
    <div className="bg-white flex justify-around">
      <div className="space-y-4 p-20">
        <h1 className="text-[#0C6967] italic text-4xl  ">About Us</h1> <br />
        <p className="text-[#6B788E]">WE PRIDE OURSELF ON</p>
        <div>
          <h1 className="text-orange-500 text-4xl font-bold">
            Our authentic momo recipes
          </h1>
          <h1 className="text-4xl font-bold">
            passed down through generations
          </h1>
        </div>
      </div>


      <div className="w-96 p-4 ">
        <img src={heroimage} alt="" />
      </div>
    </div>
  );
}

export default Abouthero;