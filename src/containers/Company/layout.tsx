import React from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../Landing/components/Header";

const CompanyLayout: React.FC = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default CompanyLayout;
