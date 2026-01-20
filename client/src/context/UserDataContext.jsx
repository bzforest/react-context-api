import React from "react";

export const UserDataContext = React.createContext();
export  default function UserDataProvider({ children }) {
    const userData = {
        username: "John",
        avatar: "https://placedog.net/100/100",
        level: "platinum",
    };

    return (
        <UserDataContext.Provider value={{userData}}>
            {children}
        </UserDataContext.Provider>
    );
}