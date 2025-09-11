import React from "react";
import cart from "./assets/svg/grocery-store-white.svg"
import search from "./assets/svg/magnifying-glass.svg"
import product from "./assets/img/productImage.png"

function HomePage() {
  return (
    <section className="h-screen bg-[url('./Model/assets/img/background.jpg')] bg-cover w-screen bg-center flex flex-col">
        {/* <p>Hello world</p> */}
        <div className="flex flex-row justify-between bg-black/60 px-4 py-2 rounded">
          <div className="flex flex-row">
            <img src={cart} className="w-20 mr-6"/>
            <h1 className="text-white mt-3 text-2xl font-medium">E-CommersApp</h1>
          </div>
          <div className="flex flex-row items-center">
            <input type="text" className="border-r-white h-10 rounded-l-2xl p-4 bg-amber-50/80 text-black"/>
            <a href="" className="bg-amber-50/80 rounded-r-2xl h-10">
              <img src={search} className="pt-2.5 pr-2 pl-1 w-8"/>
            </a>
            <a href="" className="ml-2 bg-green-400 h-10 rounded-4xl">
              <p className="p-4 pt-2 text-black font-bold">Sign In</p>
            </a>
          </div>
        </div>
        <div>
          <div className="rounded-2xl bg-white/15 backdrop-blur-lg border 
                        border-white/30 shadow-xl pt-5 pb-8 pr-8 pl-8 max-w-lg w-[90%] m-5">
          <div className="relative">
            {/* Overlay CTA */}
            <a
              href=""
              className="absolute top-79 left-80 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border 
                        border-white/30 shadow-xl h-9 max-w-30"
            >
              <span className="px-4 pt-1 text-black font-bold">Shop Now</span>
            </a>

            {/* Content below */}
            <div>
              <p className="text-white text-[36px] font-semibold">Explore</p>
              <div className="flex flex-row">
                <p className="mt-3">
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nesciunt, voluptates qui minus nobis aperiam non, numquam ipsa aliquid veniam perferendis vero? Cupiditate iure eos sequi doloribus dolor ratione id iste!
                </p>
                <img src={product} className="w-56 rounded-2xl mt-3 ml-2" alt="Product" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
