import { useNavigate } from "react-router-dom";
import useFetchApi from "../../hooks/useFetchApi";
import Button from "../Common/Button";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useEffect, useState } from "react";
function ProductList() {
  const Navigate = useNavigate();
  const { product, error, loading } = useFetchApi();
  const [filterProduct, setFilterProduct] = useState([]);

  // console.log(product);
  const filterFirstProduct = (country = "Asian") => {
    const filterItem = product?.filter((item) => {
      return item.cuisine == country;
    });
    setFilterProduct(filterItem);
  };

  useEffect(() => {
    filterFirstProduct();
  }, [product]);

  if (loading) {
    return (
      <h1 className="text-black font-bold text-2xl text-center my-10">
        {" "}
        Loading...{" "}
      </h1>
    );
  }
  if (error) {
    return (
      <h1 className="text-red-600 text-2xl text-center my-10">
        {" "}
        Some error is occurred{" "}
      </h1>
    );
  }
  return (
    <div className="flex  py-5 gap-y-5 flex-col justify-center items-center">
      <div className="flex gap-y-3  flex-col items-center">
        <h1 className="text-2xl font-bold  ">Our Most Popular Recipes</h1>
        <p>
          Browse through a varieties of recipes with fresh ingredients selected
          only from the best places
        </p>
      </div>
      <div className="   button flex gap-x-3">
        <Button
          color="black"
          hight="20"
          width="100px"
          onClick={() => {
            filterFirstProduct("Asian");
          }}
        >
          Asian
        </Button>
        <Button
          color="black"
          hight="20"
          width="100px"
          onClick={() => {
            filterFirstProduct("Pakistani");
          }}
        >
          Pakistani
        </Button>
        <Button
          color="black"
          hight="20"
          width="100px"
          onClick={() => {
            filterFirstProduct("Italian");
          }}
        >
          Italian
        </Button>
      </div>
      <div className="min-h-72">
        {filterProduct.length > 0 ? (
          <div className="  flex gap-3 p-4">
            {filterProduct.map((item) => {
              return (
                <div
                 onClick={() => {
                  Navigate("/productDetail",{state:item});
                }}
                  key={item.id}
                  className=" w-44 min-h-64 bg-white text-center  "
                >
                  <img
                    className="w-full min-h-[70%]"
                    src={item.image}
                    alt="Product_image"
                  />
                  <div className="h-[30%]">
                    <p>{item.name}</p>
                    <p>Rs.{item.caloriesPerServing}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div>product not Found</div>
        )}
      </div>
      <div>
        <Button
          color="green"
          hight="10"
          width="200px"
          onClick={() => {
            Navigate("/menu");
          }}
        >
          Explore Our Menu
          <IoIosArrowRoundForward size={25} />
        </Button>
      </div>
    </div>
  );
}

export default ProductList;
