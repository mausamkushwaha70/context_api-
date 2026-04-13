import { createContext } from "react";
import { useState } from "react";
const ContextData = createContext();

export const ContextProvider = ({ children }) => {
  const [toggle, settoggle] = useState(false);
  const [registerUser, setregisterUser] = useState(
    JSON.parse(localStorage.getItem("register User")) || []
  )
  const [LoginUser, setLoginUser] = useState(
    JSON.parse(localStorage.getItem("Login User")) || []
  )

  return (
    <ContextData.Provider
      value={{
        toggle,settoggle,registerUser,setregisterUser, LoginUser,setLoginUser
      }}
    >
      {children}
    </ContextData.Provider>
  );
};

export default ContextData;
