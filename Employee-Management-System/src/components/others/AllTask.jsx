import React from "react";
import { useAuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData, setuserData] = useAuthContext();

  return (
    <div className="p-4 sm:p-6 bg-neutral-900 mt-6 rounded-2xl shadow-sm">
      <h1 className="mb-4 text-lg sm:text-xl md:text-2xl text-center text-gray-100 font-semibold">
        All Tasks Assigned
      </h1>

      {/* Header row (visible on md+) */}
      <div className="hidden md:grid grid-cols-5 gap-4 bg-neutral-800/50 mb-3 py-2 px-3 rounded-md items-center">
        <div className="text-sm font-medium text-gray-200">Employee</div>
        <div className="text-sm font-medium text-gray-200 text-center">New</div>
        <div className="text-sm font-medium text-gray-200 text-center">
          Active
        </div>
        <div className="text-sm font-medium text-gray-200 text-center">
          Completed
        </div>
        <div className="text-sm font-medium text-gray-200 text-center">
          Failed
        </div>
      </div>

      <div
        id="alltask"
        className="max-h-[56vh] sm:max-h-[48vh] overflow-y-auto space-y-3"
      >
        {Array.isArray(userData) && userData.length > 0 ? (
          userData.map((elem, idx) => {
            const key = elem.id ?? elem.email ?? idx;

            return (
              <div
                key={key}
                className="bg-neutral-800/60 border border-neutral-700 rounded-lg p-3 md:p-4 flex flex-col md:grid md:grid-cols-5 md:items-center gap-3 md:gap-4"
                role="group"
                aria-label={`Tasks for ${elem.firstName ?? "Unknown"}`}
              >
                {/* Employee info */}
                <div className="flex items-center space-x-3 md:space-x-4">
                  <div className="shrink-0">
                    <div className="h-10 w-10 rounded-full bg-neutral-700 flex items-center justify-center text-sm font-semibold text-gray-100">
                      {elem.firstName?.[0]?.toUpperCase() ?? "U"}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-100">
                      {elem.firstName ?? "Unknown"}
                    </div>
                    <div className="text-xs text-gray-400">
                      {elem.email ?? "-"}
                    </div>
                  </div>
                </div>

                {/* Counters */}
                <div className="flex flex-wrap items-center gap-3 md:justify-around md:col-span-4">
                  <CountBadge
                    labelMdHidden="New"
                    value={elem.taskCount?.newTask ?? 0}
                    bg="bg-sky-600"
                    textColor="text-white"
                  />
                  <CountBadge
                    labelMdHidden="Active"
                    value={elem.taskCount?.active ?? 0}
                    bg="bg-emerald-500"
                    textColor="text-white"
                  />
                  <CountBadge
                    labelMdHidden="Completed"
                    value={elem.taskCount?.completed ?? 0}
                    bg="bg-amber-400"
                    textColor="text-neutral-900"
                  />
                  <CountBadge
                    labelMdHidden="Failed"
                    value={elem.taskCount?.failed ?? 0}
                    bg="bg-red-600"
                    textColor="text-white"
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center text-sm text-gray-400 py-6">
            No tasks or employees found.
          </div>
        )}
      </div>
    </div>
  );
};

// Small presentational component for badges to keep markup clean
const CountBadge = ({
  labelMdHidden,
  value,
  bg = "bg-sky-600",
  textColor = "text-white",
}) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-gray-300 md:hidden">
        {labelMdHidden}
      </span>
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${bg} ${textColor}`}
      >
        {value}
      </span>
    </div>
  );
};

export default AllTask;
