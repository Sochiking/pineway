import React from "react";

const HeroSection = () => {
  return (
    <div className="flex flex-col max-w-md">
      {/* Badge */}
      <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm w-fit mb-4">
        We’re now in Alpha! 🥳
      </span>

      {/* Headline */}
      <h1 className="text-5xl font-bold mb-4 leading-tight">
        Make more. <br /> Manage less.
      </h1>

      {/* Subtext */}
      <p className="text-gray-600 mb-6">
        Meet the all-in-one creator platform that quietly runs the back office
        while you create and earn.
      </p>

      {/* Avatars */}
      <div className="flex items-center mb-4">
        <div className="flex -space-x-3">
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/40?img=1" alt="" />
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/40?img=2" alt="" />
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/40?img=3" alt="" />
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/40?img=4" alt="" />
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/40?img=5" alt="" />
        </div>
        <span className="ml-3 text-sm text-gray-700">
          1000+ creators have already joined!
        </span>
      </div>

      {/* Button */}
      <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium w-fit">
        Put me on the waitlist!
      </button>
    </div>

    
  );
};

export default HeroSection;