import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      {/* <Navbar /> */}
      {/* <div style={{ padding: 20 }}> */}
      <Outlet /> {/* This is where child routes render */}
      {/* </div> */}
    </>
  );
}
