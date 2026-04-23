import { useState, useEffect } from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { ArrowRightCircle } from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css';

function NavBar() {
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
  const onScroll = () => {
    if (window.scrollY > 50) {
      setScrolled(true);
  } else {
    setScrolled(false);
  }
  }
     window.addEventListener("scroll", onScroll);
     return () => window.removeEventListener("scroll", onScroll);
  }, [])
    const onUpdateActiveLink = (value) => {
    setActiveLink(value);
  }
  return (
    <Navbar expand="md" className={scrolled ? "scrolled" : ""}>
    <Container>
      <Navbar.Brand href="#">
        <img className="main-logo" src={"https://www.fue.edu.eg/ImageHandler.ashx?Id=3995&SS=99a1b6568312e62fc9f294d26f48c682"} alt="FUE" />
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav">
        <span className="navbar-toggler-icon"></span>
      </Navbar.Toggle>
      <Navbar.Collapse id="basic-navbar-nav">
      <Nav className="ms-auto">
        <Nav.Link href="#home" className={activeLink === 'home' ? 'active navbarlink' : 'navbar-link'} onClick={() => onUpdateActiveLink('home')}>Home</Nav.Link>
        <Nav.Link href="#skills" className={activeLink === 'skills' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('skills')}>Skills</Nav.Link>
        <Nav.Link href="#projects" className={activeLink === 'projects' ? 'active navbar-link' : 'navbar-link'} onClick={() => onUpdateActiveLink('projects')}>Projects</Nav.Link>
      </Nav>
      <span className="navbar-text">
        <div className="icons">
          <a href="#"><img src={"https://static.vecteezy.com/system/resources/previews/018/930/698/original/facebook-logo-facebook-icon-transparent-free-png.png"} alt="Facebook" /></a>
          <a href="#"><img src={"https://static.vecteezy.com/system/resources/previews/002/534/049/original/social-media-icon-instagram-logo-free-vector.jpg"} alt="Instgram" /></a>
          <a href="#"><img src={"https://static.vecteezy.com/system/resources/previews/018/910/721/non_2x/linkedin-logo-linkedin-symbol-linkedin-icon-free-free-vector.jpg"} alt="Linkedin" /></a>
        </div>
       
       <button onClick={() => console.log('connect')}>Let’s Connect <ArrowRightCircle size={25} /></button>
       </span>
     </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;