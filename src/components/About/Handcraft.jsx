import React from "react";
import chef2 from "../../assets/images/chef2.jpg";
import momo2 from "../../assets/images/momo2.png";

function Handcraft() {
  return (
    <div className="flex bg-white justify-around p-10">
      <div className="relative">
        <img
          src={chef2}
          className="w-full h-70 rounded object-cover"
          alt="Chef cooking"
        />

        <img
          src={momo2}
          className="absolute -bottom-10 -left-10 w-40 md:w-52"
          alt="Momos plate"
        />
      </div>

      <div className="w-[90vh] mt-10 space-y-6">
        <h2 className="text-3xl font-bold text-gray-900 text-justify ">
         Taste the difference with <br />
          <span className="text-orange-500">
            our handcrafted momos
          </span>
        </h2>

        <p className="text-gray-600  ">
         Lorem ipsum dolor sit amet consectetur. Lectus faucibus lorem ac adipiscing. Leo odio tincidunt ipsum magna lacus viverra tincidunt. Viverra aliquet sollicitudin eget dapibus. Vestibulum velit viverra gravida consectetur sed facilisis ut morbi. Lorem ipsum dolor sit amet consectetur adipisicing elit. Id blanditiis quo dolores sint ex perferendis provident.
        </p>
      </div>
    </div>
  );
}

export default Handcraft;