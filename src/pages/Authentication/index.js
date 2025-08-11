import React from 'react'
import { Route,Routes } from 'react-router-dom'

import Register from './Register'
import ForgotPassword from './ForgotPassword'
import Login from './Login'


export default function index() {
  return (

    <Routes>
        <Route path='/'>
            <Route path='login' element={<Login/>}/>
            <Route path='register' element={<Register/>}/>
            <Route path='forgot-password' element={<ForgotPassword/>}/>
        </Route>
    </Routes>
 
  )
}
