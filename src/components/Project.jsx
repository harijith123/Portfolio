import React from 'react'
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Projects() {

  const myProjects=[
    {title:"Student Management",description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae laboriosam eos provident! Accusamus rem nulla rerum facilis minima soluta est obcaecati neque qui iure quis nobis accusantium, totam quod facere!",
      image:"/projects/project1.png"
    },
    
    {title:"Todo App",description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae laboriosam eos provident! Accusamus rem nulla rerum facilis minima soluta est obcaecati neque qui iure quis nobis accusantium, totam quod facere!",
      image:"/projects/project2.png"
    },
    {title:"Lead Management",description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae laboriosam eos provident! Accusamus rem nulla rerum facilis minima soluta est obcaecati neque qui iure quis nobis accusantium, totam quod facere!",
      image:"/projects/project3.png"
    },
    {title:"Diet Planner",description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae laboriosam eos provident! Accusamus rem nulla rerum facilis minima soluta est obcaecati neque qui iure quis nobis accusantium, totam quod facere!",
      image:"/projects/project4.png"
    }
    
  ]
  return (
    <div>
      <h3 className='text-center text-primary-emphasis mt-5' id='projects'> My Projects</h3>
      <Row className='m-5'>
        {
          myProjects.map((project)=>(
            <Col className='mb-3'>
              <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={project.image} height={'200px'} />
      <Card.Body>
        <Card.Title>{project.title}</Card.Title>
        <Card.Text>
          {project.description}
        </Card.Text>
        <Button variant="" style={{backgroundColor:"rgb(255, 174, 0)"}}>Go somewhere</Button>
      </Card.Body>
    </Card>
            </Col>
          ))
        }
      </Row>
    </div>
  )
}

export default Projects