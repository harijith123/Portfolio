import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import profile from '../assets/profile.png'

function Home() {
  return (
    <Container>
      <Row className='mt-5'>
        <Col className='d-flex flex-column justify-content-center align-items-center'>
        <h1>Harijith M P</h1>
        <h3>Python Fullstack developer</h3>
        </Col>
        <Col className='d-flex flex-column justify-content-center align-items-center'>
        <img
    src={profile}
    alt="Harijith"
    className='border rounded-circle shadow'
    width={"300px"}
    height={"300px"}
/>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;