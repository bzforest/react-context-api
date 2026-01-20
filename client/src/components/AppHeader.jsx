import { UserDataContext } from "../context/UserDataContext";
import React from "react";

function AppHeader() {

  const {userData} = React.useContext(UserDataContext)

  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {userData.username}</h2>
    </div>
  );
}

export default AppHeader;
