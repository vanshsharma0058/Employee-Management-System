import React from "react";

const AcceptTask = ({ data }) => {
  return (
    <div
      className="shrink-0 h-full w-[300px] 
                 bg-linear-to-br from-blue-700/80 to-indigo-800/80 
                 rounded-2xl p-5 shadow-lg shadow-blue-900/30
                 flex flex-col" // 🔥 Added
    >
      <div className="flex items-center justify-between">
        <h3 className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-xl">
          {data.category}
        </h3>
        <h4 className="text-sm px-3 py-1 rounded-xl bg-black/20 text-white">
          {data.date}
        </h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold text-white">{data.title}</h2>
      <p className="text-sm mt-2 text-gray-200">{data.description}</p>

      {/* 🔥 This pushes the button section to bottom */}
      <div className="mt-auto flex justify-between pt-4">
        <button className="px-2 py-1 cursor-pointer text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
          Mark as Completed
        </button>
        <button className="px-2 py-1 cursor-pointer text-sm bg-red-800 text-white rounded-lg hover:bg-red-700">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
