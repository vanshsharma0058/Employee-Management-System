import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div
      className="shrink-0 h-full w-[300px]  flex flex-col
                      bg-linear-to-br from-gray-600/80 to-gray-700/80
                      rounded-2xl p-5 shadow-lg shadow-gray-900/30"
    >
      <div className="flex items-center justify-between">
        <h3
          className="bg-gray-600 hover:bg-gray-700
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
        <button className="px-2 py-1 cursor-pointer text-sm bg-gray-600 text-white rounded-lg hover:bg-gray-700 w-full">
          Completed Task
        </button>
      </div>
    </div>
  );
};

export default CompleteTask;
