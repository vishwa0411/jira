import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavScrollExample() {
  return (
    <>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">JIRA</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
          <NavDropdown title="Features" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">All Features</NavDropdown.Item>
              <NavDropdown.Item href="#action4"> Rovo in jira
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#action2"></Nav.Link>
            <NavDropdown title="Solutions" id="navbarScrollingDropdown">
                <NavDropdown.Item href="#action3">TERMS</NavDropdown.Item>
                <NavDropdown.Item href="#action4">  Marketing </NavDropdown.Item>
                <NavDropdown.Item href="#action5"> Developer  </NavDropdown.Item>
                <NavDropdown.Item href="#action5"> Operator</NavDropdown.Item>
                <NavDropdown.Item href="#action5"> IT </NavDropdown.Item>
                <NavDropdown.Item href="#action5"> Engineering </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#">Guide</Nav.Link>
            <NavDropdown title="Templates" id="navbarScrollingDropdown">
                <NavDropdown.Item href="#action3">All Templates</NavDropdown.Item>
                <NavDropdown.Item href="#action4">  Software development</NavDropdown.Item>
                <NavDropdown.Item href="#action5"> Finance </NavDropdown.Item>
                <NavDropdown.Item href="#action5"> Marketing</NavDropdown.Item>
                <NavDropdown.Item href="#action5"> Design </NavDropdown.Item>
                <NavDropdown.Item href="#action5"> Sales </NavDropdown.Item>
                <NavDropdown.Item href="#action5"> IT Operations </NavDropdown.Item>
                <NavDropdown.Item href="#action5"> HR </NavDropdown.Item>
            </NavDropdown>
          </Nav>
           <Nav.Link href="#">Sign In</Nav.Link>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
     </Navbar>
     </>
  );
}

export default NavScrollExample;