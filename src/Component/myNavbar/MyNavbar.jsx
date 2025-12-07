import React, { useState, useEffect } from 'react'

import { NavLink, Link } from "react-router-dom";


export default function MyNavbar() {

  const [navClass, setNavClass] = useState("p-2");

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 40) {
        setNavClass("p-2 ");
      } else {
        setNavClass("p-4 ");
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav id='navbar' className={`navbar navbar-expand-lg  fixed-top   ${navClass}`}>
        <div className="container-fluid">
          <Link className="navbar-brand ms-5 text-uppercase" to={'/'}>Start Framework</Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto me-5 mb-4 mb-lg-0">

              <li className="nav-item me-4">
                <NavLink className="nav-link " aria-current="page" to={'/about'}>
                  ABOUT
                </NavLink>
              </li>

              <li className="nav-item me-4">
                <NavLink className="nav-link" to={'/portoflo'}>
                  PORTFOLIO
                </NavLink>
              </li>

              <li className="nav-item me-4">
                <NavLink className="nav-link" to={'/contact'}>
                 CONTACT
                </NavLink>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}
