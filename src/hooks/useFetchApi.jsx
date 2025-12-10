import { useEffect, useState } from "react";

function useFetchApi() {
  const [product, setProduct] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const getProduct = async () => {
    try {
      setLoading(true);
      let res = await fetch("https://dummyjson.com/recipes");
      res = await res.json();
      setProduct(res.recipes);
      setError(false);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setError(true);
      setLoading(false);
    }
  };
  useEffect(() => {
    getProduct();
  }, []);

  return {
    product,
    error,
    loading
  };
}

export default useFetchApi;
