import React from 'react'
import { Button, TextField } from '@mui/material';
import { Form } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';




function EditEmp() {
    const {id}=useParams();
    const navigate=useNavigate();
    const [employee,setEmployee]=useState({
        name:"",
        email:"",
         age: "",
    phone: "",
    duration: "",
    position: "",
    worktype: "",
    salary: ""
    })
    //fetch existing data
    useEffect(()=>{
        axios.get(`https://employeemagement.onrender.com/employees/${id}`)
        .then((res)=>setEmployee(res.data))
        .catch((err)=>console.log(err)
        )

    },[id])
    // handle input change
    const handlechange=(e)=>{
    setEmployee({...employee,[e.target.name]:e.target.value})
    }
    // update employee
    const handleUpdate=async(e)=>{
        e.preventDefault();
            const confirmResult = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to update this employee’s details?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, update it!"
    }); 
    if (confirmResult.isConfirmed) {
        axios.put(`https://employeemagement.onrender.com/employees/${id}`,employee)
        .then(()=>{
            Swal.fire({
          title: "Success!",
          text: "Employee details updated successfully!",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "OK"
        }).then(() => {
          navigate(`/view/${id}`); // Redirect after closing alert
        });
        })
        .catch(() => {
        Swal.fire({
          title: "Error!",
          text: "Failed to update employee details.",
          icon: "error",
          confirmButtonColor: "#d33"
        });
      });
      
    }

        
    }

  return (
    <>
    <div
    style={{
      background: 'linear-gradient(to right, #200122, #6f0000)',
      color: 'white',
      minHeight: '100vh',
      padding: '40px'
    }}
    >
        <h1 style={{
        fontFamily: 'Libertinus Math',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '2rem',
        background: 'linear-gradient(to right, #FF0080, #FF8C00, #40E0D0)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        Edit Employee
      </h1>
        <Form onSubmit={handleUpdate} style={{width:'600px',marginLeft:'450px'}}  className='text-light'>
          <Form.Group className=" mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter name"
              name="name"
              value={employee.name || ""}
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
              value={employee.email || ""}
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
              value={employee.age || ""}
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
              value={employee.phone || ""}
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
              value={employee.duration || ""}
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
              value={employee.position || ""}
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
              value={employee.worktype || ""}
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
              value={employee.salary || ""}
              onChange={handlechange}
              
              required
            />
          </Form.Group>


          <div style={{ marginTop: "30px", textAlign: "center" }}>
            <Button type="submit" variant="contained" color="primary">
              Update
            </Button>
            <Button
              onClick={() => navigate(`/view/${id}`)}
              variant="outlined"
              color="success"
              style={{ marginLeft: "15px" }}
            >
              Cancel
            </Button>
          </div>
        </Form>

    </div>

      
    </>
  )
}

export default EditEmp
