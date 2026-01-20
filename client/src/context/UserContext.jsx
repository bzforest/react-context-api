import { createContext, useContext } from "react";

const UserContext = createContext();

export const UserProvider = ({ children, userData }) => {
  return (
    <UserContext.Provider value={userData}>{children}</UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);

export default UserContext;
