import React, { createContext, useEffect, useState } from "react";
import { useContext } from "react";
import { getLocalstorage, setLocalstorage } from "../Utils/LocalStorage";
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setuserData] = useState(null);

  //pass the data
  useEffect(() => {
    setLocalstorage();
    const { employees } = getLocalstorage();
    setuserData(employees);
  }, []);

  return (
    <div>
      <AuthContext.Provider value={[userData, setuserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  );
};

export default AuthProvider;

//custom hooks for use the context
export const useAuthContext = () => useContext(AuthContext);
