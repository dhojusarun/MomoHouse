import React from "react";
import chef from "../../assets/images/chef.png";
function Allergyhero() {
  return (
    <div className="bg-white flex justify-around ">
      <div className="space-y-5 mt-25">
        <h1 className="text-[#0C6967] italic text-4xl  ">Allergy Advices</h1>{" "}
        <br />
        <p className="text-[#6B788E]">AT OUR RESTAURANT</p>
        <h1 className="font-bold text-2xl text-justify">
          We use only the freshest and highest <br /> quality ingredients in all
          our dishes,
          <br />{" "}
          <span className="text-orange-500">
            and offer transparency in our ingredient <br />labeling.
          </span>
        </h1>
      </div>

      <div className="w-96 p-4 ">
        <img src={chef} alt="" />
      </div>
    </div>
  );
}

export default Allergyhero;