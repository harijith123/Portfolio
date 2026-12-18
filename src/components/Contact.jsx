
import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function Contact() {
  return (
    <Container className='mt-5 mb-5' id='contact'>

      <Row className='text-center mb-5'>
        <Col>
          <h1>Contact Me</h1>
          <p className='text-muted'>
            Feel free to get in touch with me
          </p>
        </Col>
      </Row>

      <Row>

        <Col md={6}>
          <h3>Let's Connect</h3>

          <p>
            I am interested in software development opportunities
            and collaborations. You can contact me through the
            following platforms.
          </p>

          <p><b>Email:</b> yourmail@gmail.com</p>

          <p>
            <b>GitHub:</b>{' '}
            <a href="https://github.com/yourusername">
              GitHub Profile
            </a>
          </p>

          <p>
            <b>LinkedIn:</b>{' '}
            <a href="https://linkedin.com/in/yourusername">
              LinkedIn Profile
            </a>
          </p>
        </Col>

        <Col md={6}>
          <Form>

            <Form.Group className='mb-3'>
              <Form.Label>Your Name</Form.Label>
              <Form.Control type='text' placeholder='Enter your name' />
            </Form.Group>

            <Form.Group className='mb-3'>
              <Form.Label>Email Address</Form.Label>
              <Form.Control type='email' placeholder='Enter your email' />
            </Form.Group>

            <Form.Group className='mb-3'>
              <Form.Label>Subject</Form.Label>
              <Form.Control type='text' placeholder='Enter subject' />
            </Form.Group>

            <Form.Group className='mb-3'>
              <Form.Label>Message</Form.Label>
              <Form.Control as='textarea' rows={4}
                placeholder='Write your message' />
            </Form.Group>

            <Button variant='primary' type='submit'>
              Send Message
            </Button>

          </Form>
        </Col>

      </Row>
    </Container>
  )
}

export default Contact
