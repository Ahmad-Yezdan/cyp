import React from 'react'
import { Route,Routes } from 'react-router-dom'
import HomeD from './HomeD'

export default function index() {
  return (
    <Routes>
        <Route path='/'>
            <Route index element={<HomeD/>}/>
        </Route>
    </Routes>
  )
}
