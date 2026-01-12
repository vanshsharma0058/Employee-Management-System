import React, { useState } from "react";

const Login = ({ handlelogin }) => {
  const [email, setemail] = useState("");
  const [password, setipassword] = useState("");

  const submitform = (e) => {
    e.preventDefault();
    handlelogin(email, password);
    setemail("");
    setipassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* Card: mobile-first, constrained width on larger screens */}
      <div className="w-full max-w-md bg-neutral-900 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <form className="w-full" onSubmit={submitform}>
          <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 mb-6 text-center">
            Login Form
          </h1>

          {/* Input group: full width + responsive text/padding */}

          <input
            required
            autoComplete="off"
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            placeholder="Enter your email.."
            className="w-full border-2 border-gray-300 rounded-full px-4 py-2 text-base sm:text-lg outline-none
                             focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition placeholder:text-gray-400"
          />

          <input
            required
            autoComplete="off"
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={(e) => setipassword(e.target.value)}
            placeholder="Enter your password.."
            className="w-full border-2 border-gray-300 rounded-full px-4 py-2 text-base sm:text-lg mt-4 outline-none
                             focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition placeholder:text-gray-400"
          />

          <button
            type="submit"
            className="w-full mt-6 py-3 rounded-full text-base sm:text-lg bg-gray-700 text-white hover:bg-gray-800 active:scale-95 transition-transform outline-none
                             focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 "
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
