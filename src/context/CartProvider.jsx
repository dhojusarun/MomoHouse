import { createContext, useEffect, useReducer } from "react";
import { Bounce, toast } from "react-toastify";
export const CartContext = createContext();

const getItem = () => {
  let res = localStorage.getItem("cartItem");
  return { cartItem: res ? JSON.parse(res) : [] };
};
const initialState = getItem();
const cartReducer = (state, action) => {
  switch (action.type) {
    case "AddToCart": {
      console.log(action);
      // first get the product
      // check the product exist in cart or not
      // if exist then do nothing
      // if not found in cart then add to cart or add that product to the cart, also add teh quantity
      // then return the new cart

      const isExist = state.cartItem?.find((item) => {
        return item.id == action.payload.id;
      });
      if (isExist) {
        toast.info("Product is already in cart", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });

        return state;
      } else {
        const newPayLoad = { ...action.payload, quantity: 1 };
        const newCartItem = [...state.cartItem, newPayLoad];
        toast.success(`${action.payload.name} Wow Product is Added to Cart!`, {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });

        return { cartItem: newCartItem };
      }
    }
    case "Increment": {
      // first get id of the product
      // find the product
      // then update the product quantity and return the new product

      const newCartItem = state.cartItem.map((item) => {
        return item.id == action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item;
      });
      return {
        cartItem: newCartItem,
      };
    }
    case "Decrement": {
      const newCartItem = state.cartItem.map((item) => {
        return item.id == action.payload.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item;
      });
      return {
        cartItem: newCartItem,
      };
    }
    case "Delete": {
      // get id of product
      // find and remove that product from state

      let newItem = state.cartItem.filter((item) => {
        return item.id !== action.payload.id;
      });
          toast.info("Product is deleted", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
      return {
        cartItem: newItem,
      };
    }

    case "ClearCart": {
      return {
        cartItem: [],
      };
    }
    default: {
      return state;
    }
  }
};
const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  useEffect(() => {
    localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
  }, [state]);
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
