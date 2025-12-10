import React from "react";
import chef3 from "../../assets/images/chef3.jpg";
import momo3 from "../../assets/images/momo3.png";

function Tradition() {
  return (
    <div className="flex bg-white justify-around gap-10 p-6 px-5">
      <div className="w-[90vh] mt-8 space-y-6">
        <h2 className="text-3xl font-bold text-gray-900 text-justify ">
         Our momos are the perfect  <br /> 
          <span className="text-orange-500">
              blend of tradition <br /> and innovation
          </span>
        </h2>

        <p className="text-gray-600 mt-2 ">
          Lorem ipsum dolor sit amet consectetur. Lectus lorem lorem ac
          adipiscing. Leo odio tincidunt ipsum magna lacus viverra
          tincidunt.Viverra aliquet as sollicitudin eget dapibus. Vestibulum
          velit viverra gravida consectetur sed facilisis ut morbi Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt eum quos accusamus quis modi consequuntur.
        </p>
      </div>

      <div className="relative">
        <img
          src={chef3}
          className="w-full h-70 rounded object-cover"
          alt="Chef cooking"
        />

        <img
          src={momo3}
          className="absolute -bottom-10 -left-10 w-40 md:w-52"
          alt="Momos plate"
        />
      </div>
    </div>
  );
}

export default Tradition;