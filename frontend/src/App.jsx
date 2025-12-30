import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Profile from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

import LandingPage from './pages/Landingpage'
import ProtectedRoute from './components/Privateroutes'
import AdminLogin from './pages/AdminLogin'

function App() {
  return (
    <Routes>
      <Route  path='/' element={<LandingPage/>}/>
      <Route path='/profile' element={
        <ProtectedRoute>
          <Profile/>
        </ProtectedRoute>
      } />
      <Route path='/signup' element={<Signup/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/dashboard' element={
          
            <Dashboard/>
          
        }/>
      <Route  path='/admin'  element={<AdminLogin/>}   />
    </Routes>
  )
}

export default App
