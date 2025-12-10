import { useContext } from "react";
import { CartContext } from "../context/CartProvider";
import { PiMinusSquareFill } from "react-icons/pi";
import { AiFillPlusSquare } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import Button from "../components/Common/Button";
import { NavLink, useNavigate } from "react-router-dom";
import emoji from "../assets/images/emoji.png";
function CartPage() {
  const Navigate = useNavigate();
  const { dispatch, state } = useContext(CartContext);
  const cartItems = state.cartItem;
  const totalQuantity = cartItems?.reduce((acc, item) => {
    return acc + item.quantity;
  }, 0);
  const totalPrice = cartItems?.reduce((acc, item) => {
    return acc + item.quantity * item.caloriesPerServing;
  }, 0);
  const ShippingFee = 100;
  return (
    <div>
      {cartItems.length > 0 ? (
        <div className="products flex  gap-10 p-10   ">
          <div className=" w-[70%] space-y-4">
            {cartItems.map((item) => {
              return (
                <div
                  key={item.id}
                  className="flex bg-white justify-between px-5   items-center gap-x-6  h-28   p-2"
                >
                  <div className=" flex w-[50%] h-full   gap-3  ">
                    <div className="w-[25%] h-[90%]">
                      <img className="w-full h-full" src={item.image} alt="" />
                    </div>
                    <div>
                      <h1 className="text-xl">{item.name}</h1>
                    </div>
                  </div>
                  <div>
                    <h1 className="text-2xl">Rs.{item.caloriesPerServing}</h1>
                    <button
                      onClick={() => [
                        dispatch({ type: "Delete", payload: { id: item.id } }),
                      ]}
                    >
                      <MdDelete size={25} color="red" />
                    </button>
                  </div>

                  <div className="Quantity flex gap-x-1 items-center ">
                    <button
                      onClick={() => [
                        dispatch({
                          type: "Decrement",
                          payload: { id: item.id },
                        }),
                      ]}
                    >
                      <PiMinusSquareFill size={35} />
                    </button>

                    <p className="bg-gray-400 w-7 h-7  text-center text-white ">
                      {item.quantity}
                    </p>
                    <button
                      onClick={() => [
                        dispatch({
                          type: "Increment",
                          payload: { id: item.id },
                        }),
                      ]}
                    >
                      <AiFillPlusSquare size={35} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="OrderSummary h-[60vh] space-y-4 w-[30%]   bg-white  p-4">
            <h1 className="text-2xl"> Order Summary</h1>
            <div className="flex  justify-between">
              <p>Subtotal ({totalQuantity} items)</p>
              <p>Rs.{totalPrice}</p>
            </div>
            <div className="flex  justify-between">
              <p>Shipping Fee</p>
              <p>Rs.{ShippingFee}</p>
            </div>
            <div className="flex p-4 gap-x-2 items-center">
              <input
                type="text"
                className="outline-none border rounded-md h-10 p-1  "
                placeholder="Enter Voucher Code "
              />
              <Button color="blue" hight="43px" width="100px">
                Apply
              </Button>
            </div>
            <div className="flex  justify-between">
              <p>total</p>
              <p>Rs.{totalPrice + ShippingFee}</p>
            </div>

            <div>
              <Button
                onClick={() => {
                  Navigate("/payment", { state: totalPrice + ShippingFee });
                }}
                width="350px"
                hight="50px"
                color="yellow"
              >
                {" "}
                Procced To Checkout({totalQuantity}){" "}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="m-auto w-96 text-center mt-[25vh] flex flex-col justify-center items-center p-3 space-y-10">
          <h1 className="text-2xl font-Noto capitalize">
            There are no items in this cart!
          </h1>
          <img className="w-35" src={emoji} alt="emoji" />
          <NavLink
            to="/menu"
            className="border p-3 bg-gray-300 hover:bg-gray-200"
          >
            Continue Shopping{" "}
          </NavLink>
        </div>
      )}
    </div>
  );
}

export default CartPage;
