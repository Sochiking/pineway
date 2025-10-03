import React from "react";

const FounderMessage = () => {
  return (
    <div className="relative flex justify-center py-20 bg-gray-50">
      {/* Background cards for visual effect */}
      <div className="absolute bg-white border border-gray-100 rounded-3xl shadow-lg w-[400px] h-[600px] transform -rotate-3 translate-x-4"></div>
      <div className="absolute bg-white border border-gray-100 rounded-3xl shadow-lg w-[400px] h-[600px] transform rotate-3 -translate-x-4"></div>

      {/* Main content card */}
      <div className="relative bg-white border border-gray-100 rounded-3xl shadow-xl p-8 max-w-lg mx-auto z-10">
        <h3 className="text-sm font-semibold text-gray-800 mb-6">
          From the founder
        </h3>

        {/* Highlighted Badge */}
        <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs w-fit mb-4 inline-block">
          Freedom should not be a luxury
        </span>

        {/* Paragraphs */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          Our best work happens when we’re not just creating but doing it on
          our terms, with tools that don’t get in our way.
        </p>
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          As creators, coaches, and service providers, we’re not just building
          brands, we’re managing products, bookings, content, community, and
          income. But the reality? We stitch together way too many tools,
          hoping nothing breaks before payday or worse, waiting on support
          that never comes. Just to run one business.
        </p>
        <p className="text-gray-700 text-sm leading-relaxed mb-6">
          This is the reality for digital creators in Africa, parts of the
          Middle East, and everywhere else that’s an “unsupported region.”
        </p>

        {/* "Why Pineway?" Badge */}
        <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs w-fit mb-4 inline-block">
          Why Pineway?
        </span>

        {/* More Paragraphs */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          With Pineway, you get the power to run your digital business without
          joining so many tools together. Enjoy fast payouts, analytics that
          actually show what’s selling, automations you set up once and
          forget, and real humans to support you every step of the way.
        </p>
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          This is just the beginning, and I’m excited to build it in public
          with you. If Pineway can remove even one layer of friction from your
          creative workflow, that’s a win for us. If it can become your
          business home base, even better.
        </p>
        <p className="text-gray-700 text-sm leading-relaxed mb-8">
          We’re building Pineway to go beyond functional. In a world flooded
          with new tools, we’re focused on durability, clarity, and delight:
          so creators can build with confidence on a foundation that lasts.
        </p>

        {/* Signature */}
        <p className="text-gray-800 font-script text-lg">with Love,</p>
        <p className="text-gray-800 font-script text-lg -mt-1">Debbie O.</p>
      </div>
    </div>
  );
};

export default FounderMessage;