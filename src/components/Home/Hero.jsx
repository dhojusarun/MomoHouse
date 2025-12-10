import Button from "../Common/Button";
import oneBg from "../../assets/images/oneBg.png";
import momo from "../../assets/images/Momo.png";
import circle from "../../assets/images/circle.png";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";

function Hero() {
  const Navigate = useNavigate();
  return (
    <div className="bg-white   min-h-[400px]  flex  justify-between  gap-y-5  ">
      <div className="  space-y-5 m-10 p-4  ml-44">
        <p>RESTAURANT</p>
        <h1 className="flex text-4xl  border-red-600  font-bold justify-center items-center  w-[200px] h-14">
          The
          <p
            className="bg-no-repeat h-20   w-36 bg-center bg-contain   flex justify-center items-center text-4xl  text-white  "
            style={{ backgroundImage: `url(${oneBg})` }}
          >
            #One
          </p>
        </h1>
        <h1 className="text-4xl  font-bold"> Momo Restaurant</h1>
        <p className="font-medium">
          More than 20+ Varieties of momo available for you
        </p>
        {/* <Button
          data={{ color: "#0C6967", text: "Explore Food Menu", link: "/menu" }}
        /> */}

        <Button
          color="green"
          hight="100px"
          width="210px"
          onClick={() => {
            Navigate("/menu");
          }}
        >
          Explore Food Menu
          <IoIosArrowRoundForward   size={25} />
        </Button>
      </div>
      <div className=" overflow-hidden w-[450px] h-[499px] flex justify-end   relative  ">
        <img
          className="h-[500px]  absolute  -top-10   "
          src={circle}
          alt="circle"
        />
        <img
          className="w-[400px]  absolute  top-[20%] right-[5%]  "
          src={momo}
          alt="momo"
        />
      </div>
    </div>
  );
}

export default Hero;
