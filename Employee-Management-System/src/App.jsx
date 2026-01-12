import React, { useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDash from "./components/Dashboard/EmployeeDash";
import AdminDash from "./components/Dashboard/AdminDash";
import { useAuthContext } from "./context/AuthProvider";

const App = () => {
  const [user, setuser] = useState(null);
  const [loggedInUserdata, setloggedInUserdata] = useState(null);
  const [userData, setuserData] = useAuthContext();

  //  check the user is logged in or not
  // useEffect(() => {
  //   if (AuthData) {
  //     const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  //     if (loggedInUser) {
  //       setuser(loggedInUser.role);
  //     }
  //   }
  // }, [AuthData]);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setuser(userData.role);
      setloggedInUserdata(userData.data);
    }
  }, []);

  const handlelogin = (email, password) => {
    if (email == "admin@example.com" && password == "123") {
      setuser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (userData) {
      const employee = userData.find(
        (e) => email == e.email && password == e.password
      );

      if (employee) {
        setuser("employee");
        setloggedInUserdata(employee);
      }
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "employee", data: employee })
      );
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {!user ? <Login handlelogin={handlelogin} /> : ""}
      {user == "admin" ? <AdminDash changeUser={setuser} /> : ""}
      {user == "employee" ? (
        <EmployeeDash changeUser={setuser} data={loggedInUserdata} />
      ) : (
        ""
      )}
    </>
  );
};

export default App;
