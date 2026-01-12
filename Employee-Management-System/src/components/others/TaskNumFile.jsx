import React from "react";

const TaskNumFile = ({ data }) => {
  return (
    <div className="flex flex-wrap justify-between p-6 mt-8 bg-neutral-900 gap-3 rounded-2xl">
      {/* New Task */}
      <div
        className="w-[43%] lg:w-[22%] bg-linear-to-br from-amber-600/80 to-amber-700/80 
                      rounded-2xl py-4 px-8 flex flex-col items-center justify-center 
                      min-h-[92px] sm:min-h-[110px] shadow-lg shadow-amber-900/20"
      >
        <h1 className="text-3xl text-white font-semibold">
          {data.taskCount.newTask}
        </h1>
        <h2 className="text-lg text-center text-amber-50 font-medium">
          New Task
        </h2>
      </div>

      {/* Completed */}
      <div
        className="w-[43%] lg:w-[22%] bg-linear-to-br from-cyan-600/80 to-blue-700/80
                      rounded-2xl py-4 px-8 flex flex-col items-center justify-center 
                      min-h-[92px] sm:min-h-[110px] shadow-lg shadow-blue-900/20"
      >
        <h1 className="text-3xl text-white font-semibold">
          {data.taskCount.completed}
        </h1>
        <h2 className="text-lg text-center text-blue-50 font-medium">
          Completed
        </h2>
      </div>

      {/* Accepted */}
      <div
        className="w-[43%] lg:w-[22%] bg-linear-to-br from-emerald-600/80 to-emerald-700/80 
                      rounded-2xl py-4 px-8 flex flex-col items-center justify-center 
                      min-h-[92px] sm:min-h-[110px] shadow-lg shadow-emerald-900/20"
      >
        <h1 className="text-3xl text-white font-semibold">
          {data.taskCount.active}
        </h1>
        <h2 className="text-lg text-center text-emerald-50 font-medium">
          Accepted
        </h2>
      </div>

      {/* Rejected */}
      <div
        className="w-[43%] lg:w-[22%] bg-linear-to-br from-rose-600/80 to-red-700/80 
                      rounded-2xl py-4 px-8 flex flex-col items-center justify-center
                      min-h-[92px] sm:min-h-[110px] shadow-lg shadow-red-900/20"
      >
        <h1 className="text-3xl text-white font-semibold">
          {data.taskCount.failed}
        </h1>
        <h2 className="text-lg text-center text-rose-50 font-medium">
          Rejected
        </h2>
      </div>
    </div>
  );
};

export default TaskNumFile;
