import React from "react";

export default function About() {
  return (
    <div className="bg-linear-to-b from-[#FFF7EB] to-[#F5E0C3] w-[1263px] min-h-screen  pt-28 pb-20">
      
      <h1 className="text-[#5A3E1B] text-4xl font-extrabold text-center tracking-wide">
        About Us
      </h1>

      <div className="max-w-4xl mx-auto mt-10 text-center px-5">
        <h2 className="text-3xl font-bold text-[#4b3214]">
          Welcome to <span className="text-[#9C6A32]">Elanora</span> — where elegance meets craftsmanship.
        </h2>

        <p className="text-lg text-[#5c4a32] mt-5 leading-relaxed">
          We believe every woman deserves to carry a bag that reflects her style, confidence, and personality.
        </p>

        <p className="text-lg text-[#5c4a32] mt-3 leading-relaxed">
          At Elanora, we curate <b className="text-[#9C6A32]">premium, luxury handbags</b> made with 
          high-quality materials, artistic precision, and timeless beauty.
        </p>

        <p className="text-lg text-[#5c4a32] mt-3 leading-relaxed">
          Our mission is to bring you accessories that feel special—pieces that elevate your everyday life.
        </p>
      </div>

      <h3 className="text-3xl font-bold text-center text-[#4b3214] mt-16">
        We Are Committed To
      </h3>

      <div className="flex flex-wrap justify-center gap-10 mt-10 px-6">

        <div className="bg-[#C5A572] w-[230px] h-[230px] rounded-3xl text-white p-6 shadow-xl hover:scale-105 transition">
          <h4 className="font-bold text-2xl">Premium Quality</h4>
          <p className="mt-4 text-lg font-medium">
            Only the finest materials & exquisite craftsmanship.
          </p>
        </div>

        <div className="bg-[#C5A572] w-[230px] h-[230px] rounded-3xl text-white p-6 shadow-xl hover:scale-105 transition">
          <h4 className="font-bold text-2xl">Unique Styles</h4>
          <p className="mt-4 text-lg font-medium">
            Modern, elegant, and crafted to stand out.
          </p>
        </div>

        <div className="bg-[#C5A572] w-[230px] h-[230px] rounded-3xl text-white p-6 shadow-xl hover:scale-105 transition">
          <h4 className="font-bold text-2xl">Customer Happiness</h4>
          <p className="mt-4 text-lg font-medium">
            Easy shopping, secure checkout, and warm support.
          </p>
        </div>

      </div>

      <div className="text-center mt-16 px-5">
        <h2 className="text-3xl font-bold text-[#4b3214]">
          Thank you for choosing Elanora.
        </h2>
        <p className="text-xl font-semibold text-[#7b5a34] mt-3">
          Your style journey begins here.
        </p>
      </div>

    </div>
  );
}
