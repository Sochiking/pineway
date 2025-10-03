import React from "react";

const CreatorCommandCenter = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-16">
      {/* Top Section */}
      <div className="text-center mb-24">
        <h2 className="text-5xl font-bold text-gray-900 leading-tight relative">
          <span className="font-light text-purple-600 absolute -top-8 left-1/2 -translate-x-1/2 text-2xl intelligent-text">
            intelligent
          </span>
          Your,<span className="font-light">creator command center</span>
        </h2>
      </div>

      {/* Speech Bubbles */}
      <div className="max-w-3xl mx-auto mb-20">
        <div className="flex justify-start mb-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm max-w-lg text-gray-700">
            <p>
              I just wanted to start a 1:1 coaching for mid-career folks but
              putting together so many tools just to make it work, was
              frustrating.
            </p>
          </div>
        </div>
        <div className="flex justify-end relative">
          <div className="bg-white p-6 rounded-3xl shadow-sm max-w-lg text-gray-700">
            <p>
              So I built Pineway, one place to{" "}
              <span className="font-semibold">manage</span> everything{" "}
              <span className="font-semibold">easily,</span> and actually show
              up to do the work I love.
            </p>
          </div>
          <p className="absolute -bottom-8 right-0 text-sm text-gray-500">
            Debbie • Founder, Pineway
          </p>
        </div>
      </div>

      {/* Real Creator Told Us Section */}
      <div className="max-w-4xl mx-auto flex items-start mt-28">
        <div className="relative w-40 h-40 mr-12 -mt-10">
          {/* This is a placeholder for the hand-drawn text and arrow.
              In a real application, you might use an SVG or a background image
              for better control and scalability. */}
          <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-[-15deg] text-lg font-script text-purple-700">
            this is what a real creator told us
          </p>
          <span className="absolute right-0 top-1/2 -mt-2 text-3xl text-purple-600 transform rotate-45">
            ⤴
          </span>
        </div>

        {/* Testimonial Card */}
        <div className="flex-1 bg-white border border-gray-200 rounded-xl shadow-md p-6">
          <div className="flex items-center mb-4">
            <span className="text-purple-600 text-2xl mr-2">🎵</span> {/* TikTok icon */}
            <span className="font-semibold text-gray-800">TikTok</span>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            From: <span className="font-semibold">Ayonmide</span> (Data Analyst)
          </p>
          <p className="text-gray-700 mb-4">
            I’m currently managing different tools just to run one brand. Between using
            one platform for digital products, another for links, and Notion/Google
            Drive for resources, it can get overwhelming.
          </p>
          <p className="text-gray-700">
            If Pineway can <span className="font-semibold">bring everything</span>{" "}
            (payments, resource hosting, service bookings, and even my digital presence)
            <span className="font-semibold"> into one place</span>, then that’s a win
            for me. I like that it will be a central hub, especially as someone who’s
            both a creator and a service provider.
          </p>
        </div>
      </div>

      <p className="text-center text-sm text-gray-500 mt-16">
        We really felt their frustration
      </p>
    </div>
  );
};

export default CreatorCommandCenter;