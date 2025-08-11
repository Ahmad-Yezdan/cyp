import { fetchSignInMethodsForEmail, sendPasswordResetEmail ,signInWithEmailAndPassword} from 'firebase/auth'
import { collection, query, where, getDocs } from "firebase/firestore";
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { auth, firestore } from '../../../config/firebase'

export default function ForgotPassword() {

  const [isProcessing, setIsProcessing] = useState(false)


const handleReset = async (e) => {
  e.preventDefault();
  const emailVal = e.target.email.value;
  

  setIsProcessing(true);

  // Query Firestore to check if the user with the provided email exists
  const q = query(collection(firestore, "Users"), where("email", "==", emailVal));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    // If user exists, send the password reset email
    await sendPasswordResetEmail(auth, emailVal)
      .then(() => {
        window.notify("Reset Link Sent to your Mail", "success");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        window.notify("Something Went Wrong", "error");
      });
  } else {
    // If user does not exist, notify the user
    window.notify("Email does not exist", "error");
  }

  setIsProcessing(false);
};
  
  return (
    <div className='auth'>
    <div className='container'>
      <div className='row'>
        <div className='col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-3'>
          <div className='card p-2 p-md-3 p-lg-4'>
          <div className='card-content'>
            <div className='row'>
              <div className='col'>
                <h3 className='mb-4 fw-bold'>Forgot Password</h3>
              </div>
            </div>

            <form onSubmit={(e)=>handleReset(e)}>

              <div className='row mb-3'>
                <div className='col'>
                  <label htmlFor='email'>Email</label>
                  <input type='email' className='form-control' placeholder='Email' name='email' />
                </div>
              </div>


              <div className='row mb-4'>
                <div className='col'>
                  <button className='btn btn-warning w-100' disabled={isProcessing}>
                    {!isProcessing
                      ?
                      "Reset Paaword"
                      : <div className='spinner-grow spinner-grow-sm'></div>
                    }
                  </button>
                </div>
              </div>

            </form>

            <div className='row mb-3'>
              <div className='col'>
                <p className='mb-0'>Go Back To<Link to="/auth/Login" className=' fw-bold' style={{color:'green'}}>Login</Link></p>
              </div>
            </div>

          </div>

          </div>
        </div>
      </div>
    </div>

  </div>

  )
}
