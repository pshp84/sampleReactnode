import React from "react";
import Sidebar from "./Sidebar";
import Employee from "./Employee";

const Layout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-14">
        <Employee />
      </div>
    </div>
  );
};

export default Layout;
