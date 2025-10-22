import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Router } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Header from './Components/Header'

import AddEmployee from './Pages/AddEmployee'
import View from './Pages/View'
import EditEmp from './Pages/EditEmp'








function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <Routes>

      <Route path={'/'} element={<Home/>}></Route>
     <Route path={'/AddEmp'} element={<AddEmployee/>}></Route>
     <Route path={'/view/:id'} element={<View/>}></Route>
    <Route path={'/edit/:id'} element={<EditEmp/>}></Route>
  
    
    

     </Routes>
 
    </>
  )
}

export default App
