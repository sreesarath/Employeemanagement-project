import { positions } from '@mui/system'
import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { Button, Card, Container, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'



function AddEmployee() {
  const [employee,setEmployee]=useState({
    name:"",
    email:"",
    age:"",
    phone:"",
    duration:"",
    worktype:"",
    position:"", 
    salary:""
  })
  const handlechange=(e)=>{
  setEmployee({...employee,[e.target.name]:e.target.value})
  }
  const navigate=useNavigate();
  const handlesubmitt=(e)=>{
  e.preventDefault();
  console.log('Employee Data',employee);
  axios.post('https://employeemagement.onrender.com/employees',employee).then((res)=>{
    console.log('Employee Added',res.data);
    navigate('/')
    
  }).catch((err)=>{
    console.log(err)
  }

)
  
  }
  return (
    <>
    <div
    style={{
      background: 'linear-gradient(to right, #605C3C, #3C3B3F)',
  color: 'white',
  minHeight: '100vh',
  padding: '40px'
    }}
    >
       
            
            <h3 style={{
        fontFamily: 'Libertinus Math',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '2rem',
        background: 'linear-gradient(to right, #FF0080, #FF8C00, #40E0D0)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }} className="text-center mb-2">Add Employee</h3>
            <Form style={{width:'600px',marginLeft:'450px'}} onSubmit={handlesubmitt} className='text-light'>
          <Form.Group className=" mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter name"
              name="name"
              value={employee.name}
              onChange={handlechange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              name="email"
              value={employee.email}
              onChange={handlechange}
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Age</Form.Label>
            <Form.Control
              type="number"
              placeholder="Your Age"
              name="age"
              value={employee.age}
              onChange={handlechange}
              required
            />
          </Form.Group>
          

          <Form.Group className="mb-3">
            <Form.Label>Phone Number</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter Mobile Number"
              name="phone"
              value={employee.phone}
              onChange={handlechange}
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Duration</Form.Label>
            <Form.Control
              type="text"
              placeholder="How Muny Years Has Been Working"
              name="duration"
              value={employee.duration}
              onChange={handlechange}
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Position</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter position"
              name="position"
              value={employee.position}
              onChange={handlechange}
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Work Type</Form.Label>
            <Form.Control
              type="text"
              placeholder="Part Time / Full Time"
              name="worktype"
              value={employee.worktype}
              onChange={handlechange}
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Salary</Form.Label>
            <Form.Control
              type="Number"
              placeholder="Enter salary"
              name="salary"
              value={employee.salary}
              onChange={handlechange}
              required
            />
          </Form.Group>


          <Button type='submit'  className="w-100" style={{  border: 'none' }}
              onMouseOver={(e) => (e.target.style.backgroundColor = 'black', e.target.style.color = 'white')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#24a520ff', e.target.style.color = 'white')}>
            Add Employee
          </Button>
        </Form>
            

       

    </div>

    </>
  )
}

export default AddEmployee
