import react from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import ahanalogo from "./images/ahanaLogo.png";



export default function Topbar(){
    return (
     
      <Navbar >
        <Navbar.Text>Hi , </Navbar.Text>
   
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text>
            Designation <a href="#login">Mark Otto</a>
          </Navbar.Text>
        </Navbar.Collapse>
   
    </Navbar>
      
    )
}