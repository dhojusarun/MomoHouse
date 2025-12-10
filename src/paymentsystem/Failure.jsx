import { IoIosArrowRoundBack } from "react-icons/io";
import { NavLink } from "react-router-dom";
import Paymentdecline from "../assets/images/Paymentdecline.png"

function Failure() {
  return (
    <div className="bg-gray-100 p-5   flex-col w-96 m-auto mt-10 items-center flex justify-center gap-y-5 "  >
      <img

      className="w-48"
        src={Paymentdecline}
        alt=""
      />
      <h1  className="text-2xl font-Noto text-red-500" >Payment Fail</h1>
      <NavLink className="border w-48 p-3 flex justify-center hover:bg-gray-300  text-xl text-center font-bold" to="/cart">
      <IoIosArrowRoundBack size={35} />
      
      Try Again </NavLink>
    </div>
  );
}

export default Failure;