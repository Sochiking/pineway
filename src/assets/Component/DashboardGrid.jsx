import React from "react";

const DashboardGrid = () => {
  return (
    <div className="grid grid-cols-2 gap-6 w-[600px]">
      {/* David Fern Card */}
      <div className="bg-white border border-gray-100 shadow-md rounded-2xl p-4 flex gap-3 items-center">
        <img className="w-14 h-14 rounded-full" src="https://i.pravatar.cc/100?img=8" alt="David Fern" />
        <div>
          <h4 className="font-semibold">David Fern</h4>
          <p className="text-sm text-gray-500">davidfern@email.com</p>
          <p className="text-sm text-gray-600">20 Jun, 2025 • $320.00</p>
        </div>
      </div>

      {/* Kenny Peters purchase */}
      <div className="bg-green-50 border border-green-100 shadow-sm rounded-2xl p-4">
        <p><span className="font-semibold">Kenny Peters</span> purchased</p>
        <p className="text-sm text-gray-700">The Overthinking Override System</p>
        <p className="text-green-600 font-bold mt-2">+ $26.00</p>
        <p className="text-xs text-gray-500">20 hours ago</p>
      </div>

      {/* Platforms analytics */}
      <div className="bg-orange-50 border border-orange-100 shadow-sm rounded-2xl p-4 col-span-1">
        <h4 className="font-semibold mb-2">Platforms (Jun)</h4>
        <ul className="space-y-1 text-sm">
          <li className="flex justify-between">TikTok <span className="text-green-600">52,000 ▲46%</span></li>
          <li className="flex justify-between">Instagram <span className="text-red-500">34,000 ▼2%</span></li>
          <li className="flex justify-between">Facebook <span className="text-green-600">5,234 ▲9%</span></li>
          <li className="flex justify-between">Twitter <span className="text-green-600">300 ▲13%</span></li>
        </ul>
      </div>

      {/* Prompting fundamentals */}
      <div className="bg-pink-50 border border-pink-100 shadow-sm rounded-2xl p-4">
        <h4 className="font-semibold mb-2">Prompting fundamentals</h4>
        <p className="text-sm">Prompt basics</p>
        <p className="text-sm">Advanced prompting (36:12)</p>
      </div>

      {/* Sharon Dorothy */}
      <div className="bg-pink-50 border border-pink-100 shadow-sm rounded-2xl p-4 text-center">
        <img className="w-16 h-16 mx-auto rounded-full mb-2" src="https://i.pravatar.cc/100?img=12" alt="Sharon" />
        <h4 className="font-semibold">Sharon Dorothy</h4>
        <p className="text-sm text-gray-500">Coach and Design Evangelist</p>
        <div className="flex justify-center gap-3 mt-2 text-gray-400">
          <span>🌐</span>
          <span>🐦</span>
          <span>🎵</span>
        </div>
      </div>

      {/* Digital product */}
      <div className="bg-purple-50 border border-purple-100 shadow-sm rounded-2xl p-4">
        <img className="w-14 mb-2" src="https://via.placeholder.com/60" alt="product" />
        <p className="text-sm">Digital product <br /> Sell and share any digital, downloadable asset all in one place.</p>
      </div>

      {/* Payout */}
      <div className="bg-green-50 border border-green-100 shadow-sm rounded-2xl p-4">
        <h4 className="font-semibold">Payout</h4>
        <p className="text-sm text-gray-600">CHASE **** 3124</p>
        <p className="text-green-600 font-bold mt-1">+ $26.00</p>
      </div>

      {/* Schedule a meeting */}
      <div className="bg-white border border-gray-100 shadow-md rounded-2xl p-4">
        <h4 className="font-semibold mb-2">Schedule a meeting</h4>
        <p className="text-sm text-gray-500">Jul 2025</p>
        <div className="flex gap-2 my-2">
          <div className="border rounded-lg px-3 py-1">Mon 8</div>
          <div className="border rounded-lg px-3 py-1">Tue 9</div>
        </div>
        <p className="text-sm text-gray-700">3:00 pm</p>
        <p className="text-sm text-gray-700">4:30 pm</p>
      </div>
      
    </div>
    
  );
};

export default DashboardGrid;