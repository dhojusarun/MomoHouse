import React, { useContext, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { CartContext } from "../context/CartProvider";

function Success() {
  const [searchParams] = useSearchParams();
  const {dispatch,state} = useContext(CartContext);
  const data = searchParams.get("data");
  useEffect(()=>{
    dispatch({type:"ClearCart"})
  },[])
if(!data){
  return<div className="p-1 mt-5 w-96 m-auto font-Noto">
    This page is only visible after payment is success.
    </div>
}
  let res = JSON.parse(atob(data));

  return (
    <>
      <div className="border rounded-2xl bg-gray-200 p-5 w-96 m-auto mt-[10vh]flex flex-col items-center ">
        <div className="bg-white rounded-full w-fit p-5 m-auto">
          <FaCheck size={100} color="green" />
        </div>
        <div>
          <h1 className="text-center text-4xl font-bold text-green-500">Success</h1>
        </div>
        <div className="mt-10 bg-white p-1">
          <div className="flex justify-between  p-1">
            <h1>Status</h1>
            <h1 className="underline font-bold text-red-500 text-xl">{res.status}</h1>
          </div>
          <div className="flex justify-between p-1">
            <h1>Total Amount</h1>
            <h1 className="underline font-bold text-red-500 text-xl">{res.total_amount}</h1>
          </div>
          <div className="flex justify-between  p-1">
            <h1>transaction_Code</h1>
            <h1 className="underline font-bold text-red-500 text-xl">{res.transaction_code}</h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default Success;
