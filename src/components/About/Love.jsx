import React from "react";
import chef1 from "../../assets/images/chef1.png"
import momo1 from "../../assets/images/momo1.png"
function Love() {
  return (
      <div className="flex bg-white justify-around gap-10 p-6 px-5">   
       
        <div className="w-[90vh] mt-10 space-y-6 ">
          <h2 className="text-3xl font-bold text-gray-900 text-justify ">
            Our momos are <span className="text-orange-500">made <br /> with love</span>
          </h2>

          <p className="text-gray-600 mt-2 ">
            Lorem ipsum dolor sit amet consectetur. Lectus lorem lorem ac adipiscing.
            Leo odio tincidunt ipsum magna lacus viverra tincidunt.Viverra aliquet as
            sollicitudin eget dapibus. Vestibulum velit viverra gravida consectetur sed
            facilisis ut morbi Lorem ipsum dolor sit amet consectetur adipisicing consequuntur atque aliquid accusamus reiciendis nulla in vero neque non qui soluta maiores voluptas aspernatur labore, tempora dolorum et quasi eius.
          </p>
        </div>

        <div className="relative">
          <img
            src={chef1}
            className="w-full h-70 rounded object-cover"
            alt="Chef cooking"
          />

          <img
            src={momo1}
            className="absolute -bottom-10 -left-10 w-40 md:w-52"
            alt="Momos plate"
          />
        </div>

      </div>
  );
}

export default Love;