import React from "react";
import galaxy from "./assets/img/S24.jpg";
import cart from "./assets/svg/grocery-store-white.svg"
import search from "./assets/svg/magnifying-glass.svg"

// Source data
const defaultOrders = [
  { id: 1, name: "Order", image: galaxy },
  { id: 2, name: "Order", image: galaxy },
  { id: 3, name: "Order", image: galaxy },
  { id: 4, name: "Order", image: galaxy },
  { id: 5, name: "Order", image: galaxy },
  { id: 6, name: "Order", image: galaxy },
  { id: 7, name: "Order", image: galaxy },
  { id: 8, name: "Order", image: galaxy },
  { id: 9, name: "Order", image: galaxy },
  { id: 10, name: "Order", image: galaxy },
  { id: 11, name: "Order", image: galaxy },
  { id: 12, name: "Order", image: galaxy },
  { id: 13, name: "Order", image: galaxy },
  { id: 14, name: "Order", image: galaxy },
  { id: 15, name: "Order", image: galaxy },
  { id: 16, name: "Order", image: galaxy },
  { id: 17, name: "Order", image: galaxy },
  { id: 18, name: "Order", image: galaxy },
  { id: 19, name: "Order", image: galaxy },
  { id: 20, name: "Order", image: galaxy },
  { id: 21, name: "Order", image: galaxy },
  { id: 22, name: "Order", image: galaxy },
  { id: 23, name: "Order", image: galaxy },
  { id: 24, name: "Order", image: galaxy },
];

// Gallery expects items: [{ id, src, title, subtitle }]
function SearchPage({ items = defaultOrders }) {
  return (
    <section className="min-h-screen w-[100%] bg-[url('./Model/assets/img/background.jpg')] bg-cover bg-center bg-fixed flex flex-col">
        <header className="sticky top-0 z-30 rounded-t-2xl bg-black/60 backdrop-blur-lg px-4 py-3">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row">
                <img src={cart} className="w-20 mr-6" alt="Cart" />
                <h1 className="text-white mt-3 text-2xl font-medium">E-CommersApp</h1>
              </div>
              <div className="flex flex-row items-center">
                <input
                  type="text"
                  className="h-10 rounded-l-2xl p-4 bg-amber-50/80 text-black outline-none"
                  placeholder="Search"
                />
                  <a href="" className="bg-amber-50/80 rounded-r-2xl h-10">
                    <img src={search} className="pt-2.5 pr-2 pl-1 w-8" alt="Search" />
                  </a>
                    <a href="#" className="ml-2 bg-green-400 h-10 rounded-3xl">
                      <p className="px-4 pt-2 text-black font-bold">RB</p>
                    </a>
              </div>
            </div>
          </header>
          <main>
            <div className="sticky rounded-b-xl pt-1 top-25 z-30 flex flex-row bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl">
                <a href="#" className="ml-5 mr-1.5 rounded-t-xl pl-3 pr-3 bg-white/15 hover:bg-green-500/30 transition-colors ease-in-out duration-300 
                                        backdrop-blur-lg border border-white/30 shadow-xl">
                    <span className="text-black font-semibold">Popular</span>
                </a>
                <a href="#" className="ml-1.5 mr-1.5 rounded-t-xl pl-3 pr-3 bg-white/15 hover:bg-green-500/30 transition-colors ease-in-out duration-300 
                                        backdrop-blur-lg border border-white/30 shadow-xl">
                    <span className="text-black font-semibold">Demanding</span>
                </a>
                <a href="#" className="ml-1.5 mr-1.5 rounded-t-xl pl-3 pr-3 bg-white/15 hover:bg-green-500/30 transition-colors ease-in-out duration-300 
                                        backdrop-blur-lg border border-white/30 shadow-xl">
                    <span className="text-black font-semibold">Electronic</span>
                </a>
                <a href="#" className="ml-1.5 mr-5 rounded-t-xl pl-3 pr-3 bg-white/15 hover:bg-green-500/30 transition-colors ease-in-out duration-300 
                                        backdrop-blur-lg border border-white/30 shadow-xl">
                    <span className="text-black font-semibold">Mobile</span>
                </a>
            </div>
            {/* <hr className="max-w-8xl w-[98%] mx-auto sticky top-33 z-30 border-t border-white/30" /> */}
            <div className="ml-10 mr-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 p-4">
            {items.map((it) => (
                <a href="#">
                    <div key={it.id} className="group rounded-xl overflow-hidden 
                            bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl">
                        <div className="flex flex-row">
                            <div className="aspect-[4/3] pl-3 pt-3">
                                <img
                                src={it.image}
                                alt={it.name}
                                className="h-[95%] w-96 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-3">
                                <p className="text-amber-50 font-semibold">Mobile</p>
                                <p className="text-sm text-black/70">This is the item</p>
                            </div>
                        </div>
                    </div>
                </a>
            ))}
            </div>
          </main>
    </section>
  );
}

export default SearchPage;