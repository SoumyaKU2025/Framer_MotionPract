import React from "react";
import ahanaLogo from "../../images/ahanaLogo.png";
import ahanaInnovation from "../../images/AhanaInnovation.png";
import { Nav, Navbar, NavbarBrand } from "react-bootstrap";
import "./dashboard.css";

export default function DashBoard() {
  return (
    <div>
      <img className="bg-img" src={ahanaInnovation} alt="db" />
      <div>
        <nav className="navbar">
          <div class="container-fluid p-1">
            <img className="logo" src={ahanaLogo} alt="Logo" />
            <Nav>
              {/* <Navbar.Text className="ename" style={{color:"white"}}>AS02447 | </Navbar.Text>
              <Navbar.Text className="ename" style={{color:"white"}}> Yusuf Mohammed</Navbar.Text> */}
              <a
                className="nav-link active"
                aria-current="page"
                href="#"
                style={{ color: "white" }}
              >
                Home
              </a>
              <a
                className="nav-link active"
                aria-current="page"
                href="#"
                style={{ color: "white" }}
              >
                DashBoard
              </a>
              <div style={{ paddingRight: "20px" }}>
                <button
                  type="button"
                  className="btn btn-outline-primary dbButton"
                  style={{ width: "100px" }}
                >
                  Sign Up
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary dbButton"
                style={{ width: "100px" }}
              >
                Login
              </button>
            </Nav>
          </div>
        </nav>
      </div>
      <div>
        <span className="dashboard-title">DashBoard</span>
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="dashboard-card mt-5">
          <ul className="list-group list-group-horizontal">
            <li className="list-group-item systemlist">
              <div className="row">
                <span className="span-ap">12</span>
                <span className="span-aptext">Approved Fields</span>
                <a className="link">View More</a>
              </div>
            </li>
            <li className="list-group-item systemlist">
              <div className="row">
                <span className="span-rf">12</span>
                <span className="span-rftext">Rejected Fields</span>
                <a className="link">View More</a>
              </div>
            </li>
            <li className="list-group-item systemlist">
              <div className="row">
                <span className="span-foh">12</span>
                <span className="span-fohtext">Fields On-Hold</span>
                <a className="link">View More</a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
