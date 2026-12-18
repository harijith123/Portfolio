
import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ProgressBar from 'react-bootstrap/ProgressBar';

function Skills() {
  return (
    <Container className='mt-5 mb-5' id='skills'>

      <Row className='text-center mb-5'>
        <Col>
          <h1>My Skills</h1>
          <p className='text-muted'>My technical expertise</p>
        </Col>
      </Row>

      <Row>

        <Col md={6}>

          <h5>Python</h5>
          <ProgressBar variant='dark' now={100} label="100%" className='mb-4' />

          <h5>Django</h5>
          <ProgressBar variant='dark' now={75} label="75%" className='mb-4' />

          <h5>Django REST Framework</h5>
          <ProgressBar variant='dark' now={70} label="70%" className='mb-4' />

          <h5>MySQL</h5>
          <ProgressBar variant='dark' now={75} label="75%" className='mb-4' />

        </Col>

        <Col md={6}>

          <h5>HTML</h5>
          <ProgressBar variant='dark' now={85} label="85%" className='mb-4' />

          <h5>JavaScript</h5>
          <ProgressBar variant='dark' now={65} label="65%" className='mb-4' />

          <h5>React JS</h5>
          <ProgressBar variant='dark' now={60} label="60%" className='mb-4' />

          <h5>Bootstrap</h5>
          <ProgressBar variant='dark' now={75} label="75%" className='mb-4' />

        </Col>

      </Row>
    </Container>
  )
}

export default Skills
