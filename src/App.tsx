import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'

const App = () => {
  return (
    <div>
      <Routes>
        <Route element={<Login/>} path='/'/>
        <Route element={<Register/>} path='/register'/>
      </Routes>
    </div>
  )
}

export default App
