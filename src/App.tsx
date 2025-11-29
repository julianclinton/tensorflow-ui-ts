import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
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
          </Navbar.Collapse>
        </Navbar>      
      </Container>

      <h1>TensorFlow UI</h1>
    </>
  )
}

export default App
