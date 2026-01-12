import React from "react";
import Header from "../others/Header";
import CreateTaskForm from "../others/CreateTaskForm";
import AllTask from "../others/AllTask";

const AdminDash = ({ changeUser }) => {
  return (
    <div className="p-6 md:p-10 min-h-screen bg-gray-950">
      <Header changeUser={changeUser} />
      <CreateTaskForm />
      <AllTask />
    </div>
  );
};

export default AdminDash;
