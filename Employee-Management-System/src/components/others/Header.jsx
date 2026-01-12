import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthProvider";

const Header = ({ data, changeUser }) => {
  const [username, setusername] = useState();
  const [userData] = useAuthContext();
  console.log(data);

  useEffect(() => {
    const raw = localStorage.getItem("loggedInUser");
    if (!raw) return;

    const logged = JSON.parse(raw);

    if (logged.role === "admin") {
      setusername("Vansh");
      return;
    }
    if (logged.role === "employee") {
      setusername(data.firstName);
    }
  }, [userData]);

  // to make logout function

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    changeUser("");
    // window.location.reload();
    // //reload the window automatic
  };
  return (
    <header
      className="flex items-center justify-between px-6 py-5
                       bg-neutral-900 rounded-2xl shadow-sm
                       border border-neutral-800"
    >
      {/* Left - Greeting */}
      <div>
        <h1 className="text-xl md:text-2xl font-semibold text-gray-200 leading-tight">
          Hello,
          <br />
          <span className="text-3xl md:text-4xl font-serif text-white">
            {username} 👋
          </span>
        </h1>
      </div>

      {/* Right - Button */}
      <button
        className="px-5 py-2.5 rounded-full text-sm font-medium
                   bg-neutral-700 text-white
                   hover:bg-neutral-600 active:scale-95
                   transition-all shadow-sm
                   focus:outline-none focus:ring-2 focus:ring-emerald-400"
        onClick={logOutUser}
      >
        Log Out
      </button>
    </header>
  );
};

export default Header;
