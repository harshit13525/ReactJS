import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className=" text-white px-5 py-2 bg-nevy-all nav-border d-flex justify-content-between align-items-center">
        <h3>My Portfolio<span className="dot">.</span></h3>
        <ul className="text-white text-decoration-none  d-flex justify-content-between align-items-center gap-5 list-unstyled ">
          <Link className="text-decoration-none" to="/">
            <li className="text-white ">Home</li>
          </Link>

          <Link className="text-decoration-none" to="/about">
            <li className="text-white text-decoration-none  ">About</li>
          </Link>

          <Link className="text-decoration-none" to="/Project">
            <li className="text-white ">Projects</li>
          </Link>

          <Link className="text-decoration-none" to="Contact">
            <li className="text-white ">Contact</li>
          </Link>
        </ul>
        <button className="text-white px-4 py-1 border-0 rounded  bg-btn1">
          Let's talk
        </button>
      </div>
    </>
  );
}

export default Header;
