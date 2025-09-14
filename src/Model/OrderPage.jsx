import React, {useEffect, useMemo, useState} from "react";
import galaxy from "./assets/img/S24.jpg"
import cart from "./assets/svg/grocery-store-white.svg";
import search from "./assets/svg/magnifying-glass.svg";

const defaultOrders = [
  {id:1, name:"Order", image:galaxy},
  {id:2, name:"Order", image:galaxy},
  {id:3, name:"Order", image:galaxy},
  {id:4, name:"Order", image:galaxy},
  {id:5, name:"Order", image:galaxy},
  {id:6, name:"Order", image:galaxy},
  {id:7, name:"Order", image:galaxy},
  {id:8, name:"Order", image:galaxy},
  {id:9, name:"Order", image:galaxy},
  {id:10, name:"Order", image:galaxy},
  {id:11, name:"Order", image:galaxy},
  {id:12, name:"Order", image:galaxy},
];

function OrderPage({orders = defaultOrders}) {
    const safeOrders = useMemo(() => orders ?? [], [orders]);
    const [selectedId, setSelectedId] = useState(safeOrders?.id);

    useEffect(() => {
      // if carts change and current selection is gone, reselect first
      if (safeOrders.length && !safeOrders.some(order => order.id === selectedId)) {
        setSelectedId(safeOrders.id);
      }
    }, [safeOrders, selectedId]);
  
    const selected = safeOrders.find(order => order.id === selectedId);

    return (
    <section className="min-h-screen w-screen bg-[url('./Model/assets/img/background.jpg')] bg-cover bg-center bg-fixed flex flex-col">
      <header className="sticky top-0 z-30 bg-black/60 backdrop-blur-lg px-4 py-2">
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
      <main className="flex-1 overflow-y-auto pt-5">
        <div className="flex flex-row gap-4">
          {/* Left column: cart panel */}
          <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl p-4">
            <div
              className="h-190 overflow-y-auto overscroll-contain scroll-smooth pr-2
               [&::-webkit-scrollbar]:hidden
               [-ms-overflow-style:'none'] [scrollbar-width:'none']"
              aria-label="Carts list"
            >
              {orders.map((order) => {
                const active = order.id === selectedId;
                return (
                  <a href="#">
                  <div key={order.id} 
                    onClick={() => setSelectedId(order.id)}
                    className={[
                      "rounded-xl bg-white/10 hover:bg-amber-400/30 transition-colors duration-300 ease-in-out border border-white/20 shadow p-3 mb-3",
                      active?
                        "bg-amber-400/30 border-amber-300" : "bg-white/10 hover:bg-amber-400/30 border-white/20"
                    ].join(" ")}
                  >
                    <div className="flex items-center gap-3">
                      <img src={order.image} alt={order.name} className="w-14 h-14 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="font-semibold text-black/90">{order.name}</p>
                        <p className="text-sm text-black/70 truncate">Description or details here</p>
                      </div>
                    </div>
                  </div>
                </a>
                );
              })}
            </div>
          </div>

          {/* Right column */}
          <div className="flex-1 rounded-2xl bg-white/15 backdrop-blur-lg 
                          border border-white/30 shadow-xl p-8 mr-5">
            {selected ? (
              <div className="flex items-center justify-center gap-6 pt-9">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="w-4xl h-4xl rounded-2xl object-cover"
                />
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold text-black mb-2">{selected.name}</h2>
                  <p className="text-black/80 mb-4">
                    {selected.desc ?? "Detailed information about this item goes here."}
                  </p>
                  <ul className="text-black/80 space-y-1">
                    <li>• ID: {selected.id}</li>
                    <li>• Status: In stock</li>
                    <li>• Delivery: 2–4 days</li>
                  </ul>
                  <a
                    href="#"
                    className="absolute bottom-3 right-2 z-20 flex flex-row rounded-2xl bg-white/15 hover:bg-red-400/60 transition-colors duration-300 ease-in-out backdrop-blur-lg border border-white/30 shadow-xl h-9 px-4"
                  >
                    <span className="pt-1 text-black font-bold">cancel</span>
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-black/70">No item selected.</p>
            )}
          </div>
        </div>
      </main>
    </section>
  );
}
 export default OrderPage;