import React from "react";
import Header from "../others/Header";
import TaskNumFile from "../others/TaskNumFile";
import TaskList from "../Tasks/TaskList";

const EmployeeDash = ({ data, changeUser }) => {
  return (
    <div className="p-10  h-screen">
      <Header data={data} changeUser={changeUser} />
      <TaskNumFile data={data} />
      <TaskList data={data} />
    </div>
  );
};

export default EmployeeDash;
