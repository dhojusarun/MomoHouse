import { useLocation, useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { PiMinusSquareFill } from "react-icons/pi";
import { AiFillPlusSquare } from "react-icons/ai";
import Button from "../components/Common/Button";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartProvider";

function ProductDetail() {

  const [qty,setQty]=useState(1)
  const location = useLocation();
  const { state } = location;
  const { dispatch } = useContext(CartContext);

  const Navigate=useNavigate()

  return (
    <div className="  px-20 space-y-10 p-5">
      <div className=" text  flex  p-4   min-h-96  bg-white gap-x-1">
        <div className="w-[25%]">
          <img className="w-full" src={state.image} alt="" />
        </div>
        <div className="w-[65%] p-4 space-y-7">
          <h1 className="text-2xl">{state.name}</h1>
          <h1 className="text-xl  flex  items-center gap-x-3">
            <FaStar color="yellow" /> ({state.rating})
          </h1>
          <h1 className="text-2xl">Rs.{state.caloriesPerServing}</h1>

          <div className="Quantity flex gap-x-1 items-center ">
            <span>Quantity</span>
            <button  onClick={()=>{

              if(qty>1){
                              setQty(qty-1)

              }
            }}  >
              <PiMinusSquareFill size={35} />
            </button>

            <p className="bg-gray-400 w-7 h-7  text-center text-white ">{qty}</p>
            <button  onClick={()=>{
              setQty(qty+1)
            }}  >
              <AiFillPlusSquare size={35} />
            </button>
          </div>
          <div className="btn flex gap-3">
            <Button

            onClick={()=>{
              Navigate('/payment',{state:qty*state.caloriesPerServing})
            }}
            
            color="blue" width="170px"  hight="50px">
              Buy Now
            </Button>
            <Button
              onClick={() => {
                dispatch({ type: "AddToCart", payload: state });
              }}
              color="yellow"
              width="170px"
            >
              Add To Cart
            </Button>
          </div>
        </div>
      </div>

      <div className="details bg-white p-5 space-y-3">
        <h1 className="text-2xl font-bold">
          Product details of Horlicks Classic Malt Jar 500 gm
        </h1>

        <p>
          The image provided here is only for reference purpose. Actual product
          packaging and materials may contain more and different information
          than what is shown on our app or website. We recommend that you do not
          rely solely on the information presented here and that you always read
          labels, warnings, and directions before using or consuming a product.
        </p>
      </div>
    </div>
  );
}

export default ProductDetail;