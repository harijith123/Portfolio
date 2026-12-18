
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function About() {
  return (
    <Container className='mt-5 mb-5' id='about'>

      <Row className='text-center mb-4'>
        <Col>
          <h1>About Me</h1>
          <p className='text-muted'>Know more about me</p>
        </Col>
      </Row>

      <Row className='mt-4'>

        <Col className='d-flex flex-column justify-content-center'>
          <h3>Hello, I'm Harijith</h3>

          <p>
            I am a Computer Science and Engineering graduate
            interested in software development and emerging
            technologies.
          </p>

          <p>
            I have knowledge of Python, Django, Django REST
            Framework, React JS and database management.
            I enjoy developing web applications and solving
            real-world problems through programming.
          </p>

          <p>
            Currently, I am exploring Artificial Intelligence
            and building AI-powered applications.
          </p>
        </Col>

        <Col className='d-flex flex-column justify-content-center align-items-center'>
          <h4>Personal Details</h4>

          <p><b>Name:</b> Harijith M P</p>
          <p><b>Degree:</b> B.Tech CSE</p>
          <p><b>Location:</b> Kerala, India</p>
          <p><b>Role:</b> Python Full Stack Developer</p>
          <p><b>Interests:</b> AI, Web Development</p>
        </Col>

      </Row>
    </Container>
  );
}

export default About;