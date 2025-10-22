import React from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';


function View() {
  const navigate=useNavigate()
  const {id}=useParams()
  const [employee,setEmployee]=useState(null)
  useEffect(()=>{
   axios.get(`https://employeemagement.onrender.com/employees/${id}`)
   .then((res)=>setEmployee(res.data))
   .catch((err)=>console.log(err)
   )
  },[id])
  if (!employee) return <h2 className="text-center text-light mt-5">Loading...</h2>;
  return (
    <>
    <h1  style={{
    fontFamily: 'Libertinus Math',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: '1rem',
    background: 'linear-gradient(to right, #FF0080, #FF8C00, #40E0D0)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent'
  }} className='text-center mt-3'>Employee</h1>
  <Card
  style={{
    background: 'linear-gradient(to right, #6f0000, #200122)',
    color: 'white',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    width:'800px',
    marginLeft:'380px'
  }}
>
  <Card.Img
    variant="top"
    
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLX4pUYDad09Q9tbTFznYbKkXqteOnA5tU2DN1saw-vShHzjqS83pL_FRF-QffyfvfXnw&usqp=CAU"
  style={{width:'340px',marginLeft:'230px',marginTop:'20px'}}/>
  <Card.Body>
    <Card.Title>Name:  {employee.name}</Card.Title>
    <Card.Text>
      Email: {employee.email}
    </Card.Text>
  </Card.Body>

  <ListGroup className="list-group-flush">
    <ListGroup.Item style={{ background: 'transparent', color: 'white', border: 'none' }}>
    Age:{employee.age}
    </ListGroup.Item>
    <ListGroup.Item style={{ background: 'transparent', color: 'white', border: 'none' }}>
      Phone:{employee.phone}
    </ListGroup.Item>
    <ListGroup.Item style={{ background: 'transparent', color: 'white', border: 'none' }}>
      Duration:{employee.duration ? `${employee.duration} Years` : 'N/A'}
    </ListGroup.Item>
    <ListGroup.Item style={{ background: 'transparent', color: 'white', border: 'none' }}>
      Position: {employee.position}
    </ListGroup.Item>
    
    <ListGroup.Item style={{ background: 'transparent', color: 'white', border: 'none' }}>
      Work Type:{employee.worktype}
    </ListGroup.Item>
    <ListGroup.Item style={{ background: 'transparent', color: 'white', border: 'none' }}>
   Salary:  {employee.salary}
    </ListGroup.Item>
  </ListGroup>
<div style={{marginLeft:'290px'}}>

  <Card.Body>
    
    <Button onClick={() => navigate(`/edit/${id}`)}  variant="outlined" color="primary">
        Edit
      </Button>
    <Button style={{marginLeft:"50px",color:'green'}} onClick={() => navigate('/')} variant="outlined" color="success">
        Back
      </Button>
  </Card.Body>
  </div>
</Card>
      
    </>
  )
}

export default View
