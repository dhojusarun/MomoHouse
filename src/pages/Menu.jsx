import { useNavigate } from "react-router-dom";
import useFetchApi from "../hooks/useFetchApi";
import MenuHero from "../components/Menu/MenuHero";
function Menu() {
  const Navigate = useNavigate();
  const { product, error, loading } = useFetchApi();
  if (loading) {
    return (
      <h1 className="text-black font-bold text-2xl text-center    mt-5 ">
        Loading...
      </h1>
    );
  }
  if (error) {
    return (
      <h1 className="text-red-600 text-2xl text-center    mt-5 ">
        Some error is occurred
      </h1>
    );
  }
  return (
    <>
    <MenuHero/>
    <div className="p-10 ">
      {product?.length > 0 ? (
        <div className="flex flex-wrap px-10 content-center justify-center gap-5">
          {product.map((item) => {
            return (
              <div
                onClick={() => {
                  Navigate("/productDetail",{state:item});
                }}
                key={item.id}
                className=" w-52 min-h-72   bg-white text-center  hover:shadow-md rounded-2xl hover:shadow-gray-500 "
              >
                <img
                  className="w-full min-h-[70%] rounded-t-2xl"
                  src={item.image}
                  alt="Product_image"
                />
                <div className="min-h-[30%] p-2 font-bold">
                  <p>{item.name}</p>
                  <p>Rs.{item.caloriesPerServing}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-red-500 font-bold text-xl  text-center ">
          Product Not Found
        </div>
      )}
    </div>
    </>
  );
}

export default Menu;
