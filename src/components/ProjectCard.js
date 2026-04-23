import { Col } from "react-bootstrap";
import Img1 from '../assets/img/project-image1.jpg';
import Img2 from '../assets/img/project-image2.jpg';
import Img3 from '../assets/img/project-image3.jpg';

export const ProjectCard = ({ title, description, imgUrl }) => {
  return (
    <Col xs={12} sm={6} md={4}>
      <div className="proj-imgbx">
        <img src={Img1} alt="project" />
        <div className="proj-txtx">
          <h4>{"Study"}</h4>
          <span>{"time to study"}</span>
        </div>
      </div>
    </Col>
  )
}