import React, { useState } from "react";
import { useAuthContext } from "../../context/AuthProvider";

const CreateTaskForm = () => {
  const initialstate = {
    title: "",
    date: "",
    assign: "",
    category: "",
    description: "",
  };
  const [input, setinput] = useState(initialstate);
  const [newtask, setnewtask] = useState({});
  const [userData, setuserData] = useAuthContext();

  // handle input change
  const handlechange = (e) => {
    const { name, value } = e.target;
    setinput((prev) => ({ ...prev, [name]: value }));
  };

  // handle form submit
  const handleform = (e) => {
    e.preventDefault();
    //Create the task object and use it directly (don't rely on another state that will update asynchronously)
    const newtaskdata = {
      ...input,
      active: false,
      failed: false,
      completed: false,
      newTask: true,
    };
    setnewtask(newtaskdata);

    // add the new task to employees task array

    const updatedData = userData.map((elem) => {
      if (input.assign == elem.firstName) {
        return {
          ...elem, // keep old employee data
          // add new task
          tasks: [...elem.tasks, newtaskdata],
          // increase task count
          taskCount: { ...elem.taskCount, newTask: elem.taskCount.newTask + 1 },
        };
      }
      return elem;
    });

    setuserData(updatedData);
    // optional: console log to verify
    console.log("added task:", newtaskdata);
    console.log("updated users:", updatedData);

    setinput(initialstate);
  };
  return (
    <div className="p-6 bg-neutral-900 mt-6 rounded-2xl shadow-sm ">
      <form
        className="w-full"
        onSubmit={handleform}
        onReset={() => setinput(initialstate)}
      >
        <h1 className="mb-3 text-2xl md:text-3xl text-center text-gray-300 shadow-orange-900">
          Create Task
        </h1>
        {/* LEFT COLUMN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="block text-sm text-gray-300 mb-1"
              >
                Task Title
              </label>

              <input
                name="title"
                type="text"
                placeholder="Enter task title..."
                required
                value={input.title}
                onChange={handlechange}
                className="w-full text-sm py-2 px-3 rounded-md bg-[#1e1e1e] border border-gray-700 text-gray-100 outline-none
                             focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
              />
            </div>

            <div>
              <label
                htmlFor="date"
                className="block text-sm text-gray-300 mb-1"
              >
                Date
              </label>

              <input
                required
                name="date"
                type="date"
                value={input.date}
                onChange={handlechange}
                className="w-full text-sm py-2 px-3 rounded-md bg-[#1e1e1e] border border-gray-700 text-gray-100 outline-none
                             focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
              />
            </div>

            <div>
              <label
                htmlFor="assign"
                className="block text-sm text-gray-300 mb-1"
              >
                Assign To
              </label>
              <input
                required
                id="assign"
                autoComplete="off"
                name="assign"
                type="text"
                value={input.assign}
                onChange={handlechange}
                placeholder="Employee name"
                className="w-full text-sm py-2 px-3 rounded-md bg-[#1e1e1e] border border-gray-700 text-gray-100 outline-none
                             focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
              />
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm text-gray-300 mb-1"
              >
                Category
              </label>
              <input
                required
                id="category"
                name="category"
                type="text"
                value={input.category}
                onChange={handlechange}
                placeholder="design, dev, etc"
                className="w-full text-sm py-2 px-3 rounded-md bg-[#1e1e1e] border border-gray-700 text-gray-100 outline-none
                             focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col">
            <label htmlFor="description" className="text-sm text-gray-300 mb-1">
              Description
            </label>
            <textarea
              required
              value={input.description}
              onChange={handlechange}
              id="description"
              name="description"
              className="w-full min-h-0 md:h-[92%] text-sm py-3 px-4 rounded-md bg-[#1e1e1e] border border-gray-700 text-gray-100 outline-none
                           focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 resize-y transition"
              placeholder="Write task details..."
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex gap-3 flex-col md:flex-row md:justify-end">
          <button
            type="reset"
            className="px-4 py-2 rounded-md text-sm border border-gray-700 text-gray-200 hover:bg-gray-800"
          >
            Reset
          </button>

          <button
            type="submit"
            className="px-5 py-2 rounded-md text-sm bg-emerald-500 hover:bg-emerald-600 text-white shadow"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTaskForm;
