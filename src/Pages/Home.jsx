import React from 'react'
import { Button, Card, CardActions, CardContent, Grid, Typography } from '@mui/material'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import AddEmployee from './AddEmployee'
import { Link, useNavigate, } from 'react-router-dom'
import Footer from '../Components/Footer'
import Swal from 'sweetalert2'




function Home() {
  const navigate=useNavigate()
    const [employee,setEmployee]=useState([])
    useEffect(()=>{
     axios.get("https://employeemagement.onrender.com/employees").then((res)=> setEmployee (res.data))

     .catch((err)=>console.log(err)
     )
     

    },[])
    const handleview=(id)=>{
      console.log(id);
      
      navigate(`/view/${id}`)
    }
    const handleDelete=(id)=>{
        Swal.fire({
    title: "Are you sure?",
    text: "This action cannot be undone!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  }).then((res)=>{
    if (res.isConfirmed) {
      axios.delete(`https://employeemagement.onrender.com/employees/${id}`)
      .then(()=>{
        setEmployee(employee.filter((emp)=>emp.id !==id))
        Swal.fire("Deleted!", "Employee has been removed.", "success");
      })
      .catch((err)=>{
        console.log(err)
        Swal.fire("Error", "Something went wrong while deleting!", "error");
        
      })
      
    }
  })
    }
  return (
    
    <>
    <div  className='container-fluid'>
        <h1   style={{
    fontFamily: 'Libertinus Math',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: '1rem',
    background: 'linear-gradient(to right, #FF0080, #FF8C00, #40E0D0)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent'
  }}className='fw-bold text-center mt-4'>Employee List</h1>
  
         < Grid container spacing={3} >
         {
            employee.map((emp)=>(
                < Grid key={emp.id}   >
         <Card style={{marginLeft:'100px'}}   className='text-center mt-5'   sx={{
               backgroundColor:'black',
               width:'220px',
               height:'220px',
               color:'white',
                boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                borderRadius: 3,
                transition: "0.3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: "0 8px 20px rgba(0,0,0,0.2)" },
              }}>
                <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: "bold",fontFamily:'Solway' }}>
                  {emp.name}
                </Typography>
                  <Typography variant="body2" sx={{ mt: 2 }} color="text.light">
                 {emp.email}
                </Typography>
                <Typography variant="body2" sx={{ mt: 2 }}>
                   {emp.position}
                </Typography>
                 <Typography variant="body1" sx={{ fontWeight: 600, mt: 2 }}>
                  💰{emp.salary}
                </Typography>
                </CardContent>
                <CardActions style={{marginLeft:"30px"}} >
                    <Button onClick={()=>handleview(emp.id)}
                  
                  variant="outlined"
                  size="small"
                  color="primary"
                 
                >
                  View
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  color="error"
                  onClick={()=>handleDelete(emp.id)}
                  
                >
                  Delete
                </Button>

                </CardActions>


         </Card>

         </Grid>
            ))
         }

         </Grid>

    </div>
    <Footer/>
      
    </>
  )
}

export default Home
