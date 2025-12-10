import React from "react";
import bg1 from "../../assets/images/bg1.png"
import bg2 from "../../assets/images/bg2.png"
import bg3 from "../../assets/images/bg3.png"
function Ingredients() {
  return (
    <div className="p-20">
      <h1 className="font-bold text-4xl justify-center items-center p-10 gap-4 flex">
        <span className="text-orange-500">Ingredient's</span>Used
      </h1>

      <div className="relative">
        <img src={bg1} className="ml-50 size-95 " alt="" /> 
        <div className="absolute top-5 left-69 space-y-6 border-3 w-[56%] p-8 h-55 border-[#0C6967] bg-white rounded-2xl ">
            <h1 className="text-3xl font-bold">For the Dough</h1>
            <ul className="text-2xl  font-medium list-disc">
                <li>120 gms refined flour</li>
                <li>1/4 tsp baking powder</li>
                <li>1/2 tsp salt water (for kneading)</li>
            </ul>
        </div>

        <img src={bg2} alt="" className="size-fit" />
         <div className="absolute top-75 left-69 space-y-6 border-3 w-[56%] p-8 h-94 border-[#0C6967] bg-white rounded-2xl ">
            <h1 className="text-3xl font-bold">For the Chicken Filling:</h1>
            <ul className="text-2xl  font-medium list-disc">
                <li>1 cup chicken (minced)</li>
                <li>1/2 cup onions, finely chopped</li>
                <li>1/4 tsp black pepper powder</li>
                <li>1 tbsp oil</li>
                <li>1/2 tsp garlic paste</li>
                <li>1/2 tsp soya sauce</li>
                <li>Salt</li>
                <li>1/4 tsp vinegar</li>
            </ul>
            </div>

         <div className="absolute top-[105vh] left-69 space-y-6 border-3 w-[56%] p-8 h-[50% ] border-[#0C6967] bg-white rounded-2xl ">
            <h1 className="text-3xl font-bold">For the Vegetarian Filling:</h1>
            <ul className="text-2xl  font-medium list-disc">
                <li>1 cup cabbage and carrots, grated</li>
                <li>2 tbsp onions , finely chopped</li>
                <li>1/2 tsp garlic, finely chopped</li>
                <li>1 tbsp oil</li>
                <li>1/4 tsp vinegar</li>
                <li>1/2 tsp soya sauce</li>
                <li>Salt</li>
                <li>Pepper</li>
                <li>1/4 tsp cornflour</li>
            </ul>
            </div>

        <img src={bg3} alt="" className="size-95 ml-[100vh]" />
         <div className="absolute  bottom-10 left-69 space-y-6 border-3 w-[56%] p-8 h-95 border-[#0C6967] bg-white rounded-2xl ">
            <h1 className="text-3xl font-bold">For Chilli Sauce:</h1>
            <ul className="text-2xl  font-medium list-disc">
                <li>25 gram garlic, peeled</li>
                <li>6 gms whole red chillies</li>
                <li>3 tbsp vinegar</li>
                <li>1 tbsp oil</li>
                <li>1/2 tsp soya sauce</li>
                <li>Salt</li>
                <li>Pepper</li>
                <li>Sugar</li>
            </ul>
            </div>


      </div>
    </div>
  );
}

export default Ingredients;