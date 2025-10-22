import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';



function Header() {
  
  return (
    <div>
      <Navbar   bg="dark" data-bs-theme="dark">
        <Container>
          <img style={{width:'40px'}} src="https://cdn-icons-png.flaticon.com/512/11934/11934062.png" alt="" />
          <Navbar.Brand  style={{fontFamily:'Sevillana',marginLeft:'15px'}} as={Link} to={'/'} href="#home"> Employee Mangement</Navbar.Brand>
          <Nav style={{marginLeft:'780px'}} className="me-auto">

            <Nav.Link  as={Link} to={'/'} >Home</Nav.Link>
            <Nav.Link  as={Link} to={'/AddEmp'}>Add Employee</Nav.Link>
            {/* <Nav.Link as={Link} to={'/View'}>Employees</Nav.Link> */}
          </Nav>
        </Container>
      </Navbar>   
    </div>
  )
}

export default Header
