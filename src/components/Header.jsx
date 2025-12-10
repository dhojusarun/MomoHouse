import { NavLink } from "react-router-dom";
import { FaFacebook } from "react-icons/fa6";
import { AiFillTikTok } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa6";
import logo from "../assets/images/logo.png";
import { FiShoppingCart } from "react-icons/fi";
import { useContext } from "react";
import { CartContext } from "../context/CartProvider";
import userImage from "../assets/images/userImage.png";
import { useAuth0 } from "@auth0/auth0-react";
function Header() {
  const { state } = useContext(CartContext);
  const cartItems = state.cartItem;
  const { user, logout, isAuthenticated } = useAuth0();

  const totalQuantity = cartItems?.reduce((acc, item) => {
    return acc + item.quantity;
  }, 0);

  return (
    <header className="  text-black   flex justify-around items-center p-5 gap-x-5  ">
      <nav className="logo">
        <NavLink to="/" className="flex justify-center items-center gap-3.5  ">
          <img src={logo} alt=" logo " />
          <h1 className="text-[#0C6967]  font-bold ">Momos</h1>
        </NavLink>
      </nav>

      <nav className="space-x-4 flex items-center">
        <NavLink to="/about"> About Us </NavLink>
        <NavLink to="/menu"> Our Menu </NavLink>
        <NavLink to="/services"> Our Services </NavLink>
        <NavLink to="/allergyAdvised"> Allergy Advised </NavLink>
        <NavLink to="/cart " className="relative">
          {totalQuantity > 0 ? (
            <p className="bg-yellow-400 rounded-full text-[10px] left-2 w-5 h-5 bottom-4 absolute flex justify-center items-center text-white">
              {totalQuantity}
            </p>
          ) : null}
          <FiShoppingCart size={25} />{" "}
        </NavLink>
      </nav>
      {/* Social Media*/}
      <nav className="flex justify-center items-center text-white gap-x-5">
        <NavLink className=" rounded-full  " to="https://www.facebook.com/">
          {" "}
          <FaFacebook color="black" size={25} />{" "}
        </NavLink>
        <NavLink className=" rounded-full  " to="https://www.tiktok.com/en/">
          {" "}
          <AiFillTikTok color="black" size={25} />{" "}
        </NavLink>
        <NavLink className=" rounded-full  " to="https://www.tiktok.com/en/">
          {" "}
          <FaInstagram color="black" size={25} />{" "}
        </NavLink>
        <NavLink
          to="/contact"
          className="bg-amber-800 h-10 w-28 p-3 flex justify-center items-center rounded-full"
        >
          {" "}
          Contact Us{" "}
        </NavLink>
        <div className=" w-14 group relative">
          {isAuthenticated && user ? (
            <img
              className="rounded-full"
              src={user?.picture}
              alt="user_image"
            />
          ) : (
            <img className="rounded-full" src={userImage} alt="user_image" />
          )}

          <div className="w-28 z-51 hidden group-hover:block absolute right-[-50px] top-9 p-4 rounded-2xl bg-gray-400  ">
            <div className="flex items-center justify-center flex-col">
              {isAuthenticated && user ? (
                <NavLink
                  className="hover:underline hover:text-red-600"
                  to="/profile"
                >
                  Profile
                </NavLink>
              ) : null}

              {!isAuthenticated && !user ? (
                <>
                  <NavLink
                    className="hover:underline hover:text-red-600"
                    to="/login"
                  >
                    Login
                  </NavLink>
                  <NavLink
                    className="hover:underline hover:text-red-600"
                    to="/register"
                  >
                    Register
                  </NavLink>
                </>
              ) : null}
              {isAuthenticated && user ? (
                <button
                  onClick={() => {
                    logout({
                      logoutParams: { returnTo: window.location.origin },
                    });
                  }}
                  className="hover:underline hover:text-red-600 cursor-pointer"
                >
                  LogOut
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
