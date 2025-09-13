import React, { useEffect, useRef } from "react";
import cart from "./assets/svg/grocery-store-white.svg";
import search from "./assets/svg/magnifying-glass.svg";
import product from "./assets/img/productImage.png";
import galaxy from "./assets/img/S24.jpg";

// Demo data
const defaultShops = [
  { id: 1, name: "Shop Details", image: galaxy },
  { id: 2, name: "Shop Details", image: galaxy },
  { id: 3, name: "Shop Details", image: galaxy },
  { id: 4, name: "Shop Details", image: galaxy },
  { id: 5, name: "Shop Details", image: galaxy },
  { id: 6, name: "Shop Details", image: galaxy },
];

function CartPage({ shops = defaultShops, interval = 3000 }) {
  // Autoplay slideshow for the horizontal scroller
  const scrollerRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const items = Array.from(el.querySelectorAll("[data-slide]"));
    if (items.length === 0) return;

    let paused = false;
    const next = () => {
      if (paused) return;
      indexRef.current = (indexRef.current + 1) % items.length;
      const target = items[indexRef.current];
      target?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    };

    const id = setInterval(next, interval);

    // Pause on hover/focus to improve UX
    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);

    return () => {
      clearInterval(id);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
    };
  }, [interval]);

  return (
    <section className="min-h-screen w-screen bg-[url('./Model/assets/img/background.jpg')] bg-cover bg-center bg-fixed flex flex-col">
      {/* Sticky title bar */}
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
              <p className="px-4 pt-2 text-black font-bold">Sign In</p>
            </a>
          </div>
        </div>
      </header>

      {/* Scrollable page content (background stays fixed) */}
      <main className="flex-1 overflow-y-auto">
        {/* First Glass */}
        <div className="flex flex-row">
          <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl pt-5 pb-8 pr-8 pl-8 max-w-lg w-[90%] ml-8 mt-5 mr-5 mb-5">
            <div className="relative">
              <a
                href="#"
                className="absolute bottom-2 right-3 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-9 px-4"
              >
                <span className="pt-1 text-black font-bold">Shop Now</span>
              </a>
              <div>
                <p className="text-white text-[36px] font-semibold">Explore</p>
                <div className="flex flex-row">
                  <p className="mt-3 text-white/90">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor.
                  </p>
                  <img src={product} className="w-60 rounded-2xl mt-3 ml-2" alt="Product" />
                </div>
              </div>
            </div>
          </div>

          {/* Second Glass */}
          <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl pt-5 pb-8 pr-8 pl-8 max-w-lg w-[90%] mt-5 mr-5 mb-5">
            <div className="relative">
              <a
                href="#"
                className="absolute bottom-2 right-3 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-9 px-4"
              >
                <span className="pt-1 text-black font-bold">Shop Now</span>
              </a>
              <div>
                <p className="text-white text-[36px] font-semibold">Beauty</p>
                <div className="flex flex-row">
                  <p className="mt-3 text-white/90">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor.
                  </p>
                  <img src={product} className="w-60 rounded-2xl mt-3 ml-2" alt="Product" />
                </div>
              </div>
            </div>
          </div>

          {/* Two small cards row */}
          <div className="w-7xl">
            <div className="flex flex-row">
              <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl pt-3 pb-3 pr-3 h-60 pl-3 max-w-108 w-[97%] mt-5 mr-5 mb-5">
                <div className="relative h-full">
                  <div className="absolute top-0 left-0 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-10 w-44">
                    <span className="px-6 text-black text-[25px] font-bold">Popular</span>
                  </div>
                  <a
                    href="#"
                    className="absolute bottom-2 right-3 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-9 px-4"
                  >
                    <span className="pt-1 text-black font-bold">Shop Now</span>
                  </a>
                  <div className="justify-center">
                    <img src={galaxy} className="rounded-2xl h-54 w-120" alt="Popular" />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl pt-3 pb-3 pr-3 h-60 pl-3 max-w-108 w-[97%] mt-5 mr-5 mb-5">
                <div className="relative h-full">
                  <div className="absolute top-0 left-0 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-10 w-44">
                    <span className="px-6 text-black text-[25px] font-bold">Most Buy</span>
                  </div>
                  <a
                    href="#"
                    className="absolute bottom-2 right-3 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-9 px-4"
                  >
                    <span className="pt-1 text-black font-bold">Shop Now</span>
                  </a>
                  <div className="justify-center">
                    <img src={galaxy} className="rounded-2xl h-54 w-120" alt="Most Buy" />
                  </div>
                </div>
              </div>
            </div>

            {/* Orders section with horizontal slideshow */}
            <div className="relative rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl pt-5 pb-8 pr-2 h-48 pl-3 max-w-4xl w-[97%] mr-5 mb-5">
              <div className="absolute top-0 left-0 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-10 w-44">
                <span className="px-10 text-black text-[25px] font-bold">Orders</span>
              </div>

              {/* Horizontal scroller with autoplay and hidden scrollbar */}
              <div
                ref={scrollerRef}
                className=" overflow-x-auto scroll-smooth snap-x snap-mandatory
                           [&::-webkit-scrollbar]:hidden
                           [-ms-overflow-style:'none'] [scrollbar-width:'none']"
                aria-label="Orders carousel"
              >
                <div className="flex gap-3 pr-2">
                  {shops.map((shop) => (
                    <div key={shop.id} data-slide className="relative flex-shrink-0 snap-start h-40 w-80">
                      <a
                        href="#"
                        className="absolute bottom-9 left-1/2 -translate-x-1/2 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-9 px-4"
                      >
                        <span className="pt-1 text-black font-bold">Shop Details</span>
                      </a>
                      <div className="justify-center">
                        <img src={shop.image} alt={shop.name} className="rounded-2xl h-38 w-80 object-cover" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Another content block */}
        <div className="flex flex-row">
          <div className="rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl pt-5 pb-8 pr-8 pl-8 max-w-lg w-[90%] ml-8 mt-5 mr-5 mb-5">
            <div className="relative">
              <a
                href="#"
                className="absolute -bottom-2 right-4 z-20 flex flex-row rounded-2xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-xl h-9 px-4"
              >
                <span className="pt-1 text-black font-bold">Shop Now</span>
              </a>
              <div>
                <p className="text-white text-[36px] font-semibold">Explore</p>
                <div className="flex flex-row">
                  <p className="mt-3 text-white/90">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor.
                  </p>
                  <img src={product} className="w-60 rounded-2xl mt-3 ml-2" alt="Product" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
}

export default CartPage;
