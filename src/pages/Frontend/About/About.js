import React from 'react'
import { Link } from 'react-router-dom'
import faizan from "../../../assets/faizan.jpg"
import atlas from "../../../assets/atlas.jpg"
import aamir from "../../../assets/9469735.jpg"




export default function About() {
  return (
    <div className='about'>
      
      <div className='container'>
      <h1 className='text-center fw-bold'>About Team</h1>
      <hr/>
        <div className='row'>
          <div className='col'>
            <div className='row'>
          <div className='col-lg-4 col-md-6 my-3'>
            <div class="card  mx-auto" style={{ width: "18rem" }}>
              <img src={faizan} class="card-img-top" alt="devlp Faizan" />
              <div class="card-body">
                <h5 class="card-title mb-0">M.Faizan Nadeem</h5>
                <small className='text-success mt-0 fw-bold'>Developer</small>
                <p class="card-text" style={{ textAlign: "justify" }}>Worked as a Frontend, Backend, and Machine Learning Model trainer on the project as a student
                  of the Computer Science Department at GCUF, under the supervision of Aamir Sheikh.</p>
                <a href="mailto:recipient@gmail.com" class="btn btn-primary w-100 fw-bold mt-3">Contact</a>
              </div>
            </div>
          </div>
          <div className='col-lg-4 col-md-6 my-3'>
            <div class="card mx-auto" style={{ width: "18rem" }}>
              <img src={atlas} class="card-img-top" alt="devlp Atlas" />
              <div class="card-body">
                <h5 class="card-title mb-0">Atlas Javed</h5>
                <small className='text-success mt-0 fw-bold'>Developer</small>
                <p class="card-text" style={{ textAlign: "justify" }}>Worked as a Frontend Developer on the project as a student
                  of the Computer Science Department at GCUF, under the supervision of Aamir Sheikh.</p>
                <a href="mailto:recipient@gmail.com" class="btn btn-primary w-100 fw-bold mt-4">Contact</a>
              </div>
            </div>
          </div>
          <div className='col-lg-4 col-md-6 my-3'>
            <div class="card  mx-auto" style={{ width: "18rem" }}>
              <img src={aamir} class="card-img-top" alt="supervisor Aamir" />
              <div class="card-body">
                <h5 class="card-title mb-0">Aamir Sheikh</h5>
                <small className='text-danger mt-0 fw-bold'>Supervisor</small>
                <p class="card-text" style={{ textAlign: "justify" }}>An experienced and senior lecturer in the Computer Science department of GCUF,
                  helped students in the development of many projects as a supervisor.</p>
                <a href="mailto:recipient@gmail.com" class="btn btn-primary w-100 fw-bold mt-4">Contact</a>
              </div>
            </div>
          </div>
        </div>
        </div>
        </div>
        <hr/>
      </div>




      <div className='container mt-5'>
        <div className='row '>
          <div className='col'>
            <div className='card px-3 desccard'>
              <h1 className='text-center fw-bold text-white'>About AI-Farming</h1>
              <p style={{ textAlign: "justify" }}>AI farming, leveraging artificial intelligence in agriculture, revolutionizes the way we grow crops and raise livestock.
                Its benefits are manifold: increased efficiency through predictive analytics, optimized resource allocation, and early detection
                of diseases or pests. AI-driven solutions enable precision farming, reducing waste and environmental impact while enhancing yields.
                Moreover, by empowering farmers with actionable insights, AI fosters sustainable practices and resilient food systems for a brighter
                agricultural future.</p>
            </div>
          </div>
        </div>
      </div>

      <div className='container-fluid my-5 '>
        <div className='row justify-content-center'>
          <div className='col-10'>
        
              <h1 className='text-center fw-bold'>About Our Website</h1>
              <p style={{ textAlign: "justify" }}>Our goal is to create ease for farmers all over the world. The most difficult phase of
               a farmer's life is when they dedicate all their efforts, money, and time to their fields, 
               expecting a profitable return at the end of the crop cycle. However, unforeseen weather changes,
                natural disasters, or choosing the wrong crop for their land, along with incorrect pesticide use, 
                often lead to poor results, rendering their efforts in vain.</p>

                <p style={{ textAlign: "justify" }}><span style={{fontSize:"30px"}} className='fw-bold text-success'>O</span>ur website aims to assist farmers in such situations. All you need to do is 
                  provide us with necessary details before planting any crop. Simply visit our website
                   and input information such as the intended sowing year, the quantity of pesticides you plan to use, 
                   the crop you intend to sow, and the average temperature of your region. With these details, we will generate 
                   results before sowing and harvesting, empowering you to make informed decisions about whether to proceed with 
                   planting in a particular field or explore other options.</p>
                     
                     <Link to='/' className='btn btn-primary fw-bold  w-100 '>Want to Predict</Link>

                  
                 
           
          </div>
        </div>
      </div>

    </div>
  )
}
