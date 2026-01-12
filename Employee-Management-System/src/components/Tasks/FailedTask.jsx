import React from "react";

const FailedTask = ({ data }) => {
  return (
    <div
      className="shrink-0 h-full w-[300px] 
                      bg-linear-to-br from-rose-600/80 to-red-700/80
                      rounded-2xl p-5 shadow-lg shadow-red-900/30 flex flex-col"
    >
      <div className="flex items-center justify-between">
        <h3
          className="bg-red-600 hover:bg-red-700
 text-white text-sm px-3 py-1 rounded-xl"
        >
          {data.category}
        </h3>
        <h4 className="text-sm px-3 py-1 rounded-xl bg-black/20 text-white">
          {data.date}
        </h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold text-white">{data.title}</h2>
      <p className="text-sm mt-2 text-gray-200">{data.description}</p>
      <div className="mt-auto pt-4 ">
        <button className="px-2 py-1 cursor-pointer text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 w-full">
          Failed Task
        </button>
      </div>
    </div>
  );
};

export default FailedTask;
