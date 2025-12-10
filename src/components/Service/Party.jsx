import React from "react";
import celebration from "../../assets/images/celebration.png";
import group from "../../assets/images/group.png";
import QRcode from "../../assets/images/QRcode.png";
function Party() {
  return (
    <div className="bg-white">
      <div className="flex justify-around p-20">
        <div className= "space-y-6">
          <div className="space-y-3 mt-10 p-2">
            <img src={celebration} alt="celebration" width="50px" />
            <h1 className="font-bold text-2xl">Private Party</h1>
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
        <img className="rounded-2xl" src={group} alt="" />
      </div>
    </div>
  );
}

export default Party;
