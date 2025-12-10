import React from "react";
import group from "../../assets/images/group.png";
import catering from "../../assets/images/catering.png";
import QRcode from "../../assets/images/QRcode.png"

function Catering() {
  return (
    <div className="flex justify-around">
      <div>
        <img className="rounded-2xl" src={group} alt="group" />
      </div>
      <div>
        <div className="space-y-3 mt-10 p-2">
          <img src={catering} alt="celebration" width="50px" />
          <h1 className="font-bold text-2xl">Catering</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Lectus faucibus <br />
            lorem ac adipiscing. Leo odio tincidunt ipsum magna lacus <br />
            viverra tincidunt.
          </p>
        </div>
           <div className="flex p-3 shadow-2xl shadow-gray-500">
                 <div>
                   <h1 className="font-bold text-4xl text-[#0C6967]">
                     Scan the QR Code
                   </h1>
                   <p>You can also check about the service</p>
                 </div>
                 <div>
                   <img src={QRcode} alt="Scan" width="120px" />
                 </div>
               </div>
      </div>
    </div>
  );
}

export default Catering;
