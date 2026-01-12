import React from "react";

const NewTask = ({ data }) => {
  return (
    <div
      className="shrink-0 h-full w-[300px] 
                      bg-linear-to-br from-emerald-600/80 to-emerald-700/80 
                      rounded-2xl p-5 shadow-lg shadow-emerald-900/30 flex flex-col"
    >
      <div className="flex items-center justify-between">
        <h3
          className="bg-emerald-600 hover:bg-emerald-700
 text-white text-sm px-3 py-1 rounded-xl"
        >
          {data.category}
        </h3>
        <h4 className="text-sm px-3 py-1 rounded-xl bg-black/20 text-white">
          {data.date}
        </h4>
      </div>
      <div>
        <h2 className="mt-4 text-2xl font-semibold text-white">{data.title}</h2>
        <p className="text-sm mt-2 text-gray-200">{data.description}</p>
      </div>
      <div className="mt-auto flex justify-between pt-4 ">
        <button className="px-2 py-1 cursor-pointer text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-900">
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
