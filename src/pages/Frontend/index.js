import React from 'react'

import { Routes, Route } from "react-router-dom";

import Home from "./Home"
import Footer from "./components/Footer"
import Header from './components/Header';
import About from './About';
import Contact from './Contac';




export default function index() {
    return (
        <>
            <Header />
            <main>
                <Routes>
                    <Route path='/'>
                        <Route index element={<Home/>} />
                        <Route path='about' element={<About/>} />
                        <Route path='contact' element={<Contact/>} />
                    </Route>
                </Routes>
            </main>
            <Footer />
        </>
    )
}
