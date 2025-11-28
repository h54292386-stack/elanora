import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import myVideo from "../assets/myVideo.mp4";

export default function Home() {
  const Navigate = useNavigate();

  const GoToShop = () => {
    Navigate("/products");
  };

  const categories = [
    "Tote Bag",
    "Shoulder Bag",
    "Sling Bag",
    "Crossbody Bag",
    "Clutch",
    "Quilted Bag",
    "Satchel",
    "Bucket Bag",
    "Hobo Bag",
    "Handheld Bag",
    "Messenger Bag",
    "Backpack",
    "Mini Bag",
  ];

  const goToCategory = (name) => {
    Navigate(`/products?category=${name.toLowerCase()}`);
  };

  const goToProduct = (id) => {
    Navigate(`/product/${id}`);
  };

  const scrollImages = [
    { id: "01", src: "https://i.pinimg.com/1200x/91/f2/b1/91f2b1c4c0e01a6e452fab284ee5c840.jpg" },
    { id: "27", src: "https://i.pinimg.com/736x/bb/8c/4c/bb8c4c51fe4505b4a0c6e4aef55500ea.jpg" },
    { id: "03", src: "https://i.pinimg.com/1200x/4d/44/86/4d4486d65722645f3eddb401a132d647.jpg" },
    { id: "08", src: "https://i.pinimg.com/1200x/df/54/cc/df54cc40c3fb244732a44a4afba0123d.jpg" },
    { id: "05", src: "https://i.pinimg.com/736x/e5/34/f6/e534f6d620284ebd4c8a716ef70c0f7d.jpg" },
    { id: "07", src: "https://i.pinimg.com/736x/51/4d/22/514d22430ca8a0badf0598751eef49b8.jpg" },
    { id: "29", src: "https://i.pinimg.com/736x/a2/fe/12/a2fe12077a4308e285a99e0fbd4a1f35.jpg" },
    { id: "06", src: "https://i.pinimg.com/1200x/ce/34/69/ce3469751072bc5d8708e17900a642d8.jpg" },
  ];

  const newArrivals = [
    { id: "09", src: "https://i.pinimg.com/736x/2b/07/a3/2b07a3c24cb423baddedaeaabf186bd8.jpg" },
    { id: "10", src: "https://i.pinimg.com/1200x/46/ba/b0/46bab02d5437228324f6e8d7009e9842.jpg" },
    { id: "24", src: "https://i.pinimg.com/1200x/2a/95/98/2a959853075fd32086ee55422febf638.jpg" },
    { id: "31", src: "https://i.pinimg.com/736x/71/ac/69/71ac69a39df2152c791de48441c4b647.jpg" },
  ];

  return (
    <div className="min-h-screen">

      <div className="mt-19">
        <video
          src={myVideo}
          autoPlay
          loop
          muted
          className="w-5xl h-[443px] mt-24 rounded-4xl shadow-gray-500 shadow-2xl ml-32"
        />
        <div className="mt-[-380px]">
          <h1 className="font-serif text-5xl text-white pt-10 ml-[530px]">
            Elanora
          </h1>
          <p className="text-white text-2xl font-bold mt-4 ml-[179px]">
            Discover the elegance of everyday luxury — where style meets sophistication.
          </p>
          <p className="text-white text-xl font-light mt-4 pl-[220px]">
            At Elanora, every design is crafted to reflect Elegance, Strength,
            Luxury, and Modern femininity.
          </p>
          <br />
          <p className="text-white text-xl font-light pl-80">
            Explore premium handbags made to inspire confidence in every step.
          </p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden bg-[#724100] mt-50 border">
        <motion.div
          className="flex gap-4 whitespace-nowrap px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "linear",
          }}
        >
          {[...categories, ...categories].map((cat, index) => (
            <button
              key={index}
              onClick={() => goToCategory(cat)}
              className="px-5 py-2 text-xl text-white font-extrabold transition min-w-max"
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      <div className="w-full h-[380px] flex justify-center items-center pb-15 pt-10 overflow-hidden">
        <motion.div
          className="flex gap-5"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          style={{ width: "150%" }}
        >
          {scrollImages.map((item, index) => (
            <motion.img
              key={index}
              src={item.src}
              onClick={() => goToProduct(item.id)}
              className="w-[350px] h-80 object-cover mt-9 rounded-xl shadow-xl cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 2, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.07 }}
            />
          ))}
        </motion.div>
      </div>

      <div className="w-full h-[500px] mt-10 bg-[#543103]">
        <h2 className="text-amber-100 text-2xl font-bold pt-6 ml-[530px]">
          Our New Arrivals
        </h2>

        <div className="grid grid-cols-4">
          {newArrivals.map((item, index) => (
            <motion.img
              key={index}
              src={item.src}
              onClick={() => goToProduct(item.id)}
              className="w-[250px] h-[250px] mt-[50px] ml-10 bg-amber-100 rounded cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 2, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.07 }}
            />
          ))}
        </div>

        <button
          onClick={GoToShop}
          className="w-[200px] bg-[#C5A572] text-white py-3 rounded-xl mt-10 ml-[530px] hover:bg-[#b49360] transition active:scale-95"
        >
          Shop Now
        </button>
      </div>
    </div>
  );
}
