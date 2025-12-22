import React from "react";
import Button from "../Common/Button";
import { NavLink } from "react-router-dom";

function Queries() {
  return (
    <div className="mt-20">
      <div className="bg-[#F5F6F7] space-y-3.5 w-260 m-auto p-5">
        <div>
          <h1 className="font-bold text-3xl text-center">Got any Queries</h1>
          <p className="text-2xl text-center">
            If you have any queries, send us a message. Our Friendly team would
            love to hear from you
          </p>
        </div>
        <div className="flex justify-center p-10">
          <Button color="green" width="210px">
            <NavLink to="/contact">Get In Touch</NavLink>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Queries;
