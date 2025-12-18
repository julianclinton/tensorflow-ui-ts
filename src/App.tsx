import React from 'react'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown'
import { Routes, Route } from 'react-router'
import Home from './views/Home.jsx'
import NotFoundPage from './views/NotFoundPage.jsx'
import { TASK_LINKS } from './util/links.js'
// import './App.css'

function App() {
  return (
    <>
      <Container fluid>
        <Navbar bg="light" expand="lg">
          <Navbar.Brand href="/">TensorFlow UI</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mr-auto">
              <Nav.Link href="/">Home</Nav.Link>
            </Nav>
            <NavDropdown title="Tasks" id="basic-nav-dropdown">
              { (TASK_LINKS as Array<any>).map((entry, i) => <NavDropdown.Item key={`task-menu-${i}`} href={entry.ref}>{entry.label}</NavDropdown.Item>) }
            </NavDropdown>
          </Navbar.Collapse>
        </Navbar>      
      </Container>

      <Routes>
        <Route path="/" element={<Home />} />
        { (TASK_LINKS as Array<any>).map((entry, i) => <Route key={`task-${i}`} path={entry.ref} element={React.createElement(entry.component)} />) }
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
