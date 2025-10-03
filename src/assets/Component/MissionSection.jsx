import React from "react";

const MissionSection = () => {
  return (
    <div className="flex justify-center items-center py-20 bg-gray-50 px-4">
      <div className="relative bg-white border border-gray-100 rounded-3xl shadow-md p-10 max-w-2xl text-center flex flex-col items-center">
        {/* Decorative background element (simplified as an SVG icon for now) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 opacity-10 pointer-events-none">
          {/* This is a placeholder for the abstract shape.
              For a precise match, you'd use an SVG or a more complex CSS shape. */}
          <svg className="w-full h-full text-purple-200" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.94.19-1.85.52-2.69L11 17.93zm0-15.86V11l-8.52-8.52C3.19 3.85 2.53 5.86 2.05 8H11zm2 15.86V11h8.52c-.49 4.08-3.55 7.44-7.52 7.93zM13 4.07V11h8.52L13 4.07z"/>
          </svg>
        </div>

        <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs w-fit mb-4 flex items-center z-10">
          <span className="mr-2">🚀</span> We're on a mission
        </span>
        <h2 className="text-4xl font-bold text-gray-900 mb-6 z-10">
          To free 1 million creators <br /> from broken tooling
        </h2>
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium w-fit z-10">
          I'm sold, waitlist please
        </button>
      </div>
    </div>
  );
};

export default MissionSection;