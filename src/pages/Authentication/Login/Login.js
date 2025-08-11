import { signInWithEmailAndPassword } from 'firebase/auth'
import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { auth, firestore } from '../../../config/firebase'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../../context/AuthContext'
import { doc, setDoc } from 'firebase/firestore'


export default function Login() {

  const { dispatch, user } = useContext(AuthContext)
  const initialState = { email: "", password: "" }
  const navigate = useNavigate()//we cant write navigate in function
  const [state, setState] = useState(initialState)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleChange = (e) => {
    setState(s => ({ ...s, [e.target.name]: e.target.value }))
  }


  const updateIsOnlineStatus = async (userId, isOnline) => {
    try {
      const userRef = doc(firestore, "Users", userId); 

      await setDoc(userRef, {
        isOnline: isOnline
      }, { merge: true }); // Use merge option to avoid overwriting existing data
  
      // console.log("User online status updated successfully.");
    } catch (error) {
      console.error("Error updating user online status:", error);
    }
  };
  

 

  const handleLogin = e => {
    e.preventDefault();

    let { email, password } = state;

    setIsProcessing(true);

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        updateIsOnlineStatus(auth.currentUser.uid, true);

        if (!user.emailVerified) {
          window.notify('Email is not verified. Please check your email inbox for verification instructions.', "error");
          setIsProcessing(false);
          dispatch({ type: "LOGOUT" });
          return;
        }
        dispatch({ type: "LOGIN", payload: { user } });
        window.notify('Logged in Successfully', "success");
        navigate('/dashboard');
     
      })
      .catch((error) => {
        console.log(error);
        window.notify('Invalid email or password. Please try again.', "error");
      })
      .finally(() => {
        setIsProcessing(false);
      });
  }




  return (
    <div className='auth'>
      <div className='container'>
        <div className='row'>
          <div className='col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-3'>
            <div className='card p-2 p-md-3 p-lg-4'>
              <div className='card-content'>
                <div className='row'>
                  <div className='col'>
                    <h3 className='mb-4 fw-bold'>Login</h3>
                  </div>
                </div>

                <form onSubmit={handleLogin}>

                  <div className='row mb-3'>
                    <div className='col'>
                      <label htmlFor='email'>Email</label>
                      <input type='email' className='form-control' placeholder='Email' name='email' onChange={handleChange} />
                    </div>
                  </div>

                  <div className='row mb-3'>
                    <div className='col'>
                      <label htmlFor='password'>Password</label>
                      <input type='password' className='form-control' placeholder='Password' name='password' onChange={handleChange} />
                    </div>
                  </div>

                  <div className='row mb-4 mt-5'>
                    <div className='col'>
                      <button className='btn btn-warning w-100 fw-bold' disabled={isProcessing}>
                        {!isProcessing
                          ?
                          "Login"
                          : <div className='spinner-grow spinner-grow-sm'></div>
                        }
                      </button>
                    </div>
                  </div>

                </form>

                
                <div className='row mb-3'>
                  <div className='col'>
                    {user && !user.emailVerified ? (
                      <p className='mb-0'>
                        Need an Account? <span className='fw-bold' style={{ color: 'green', cursor: 'pointer' }} onClick={() => window.notify("Verify Your Email First", "warning")}>Register</span>
                      </p>
                    ) : (
                      <p className='mb-0'>Need an Account? <Link to="/auth/register" className='fw-bold' style={{ color: 'green' }}>Register</Link></p>
                    )}
                  </div>
                </div>

               
                <div className='row mb-3'>
                  <div className='col'>
                    {user && !user.emailVerified ? (
                      <p className='mb-0'>
                        Forgot Password? <span className='fw-bold' style={{ color: 'blue', cursor: 'pointer' }} onClick={() => window.notify("Verify Your Email First", "warning")}>Forgot Password</span>
                      </p>
                    ) : (
                      <p className='mb-0'>Forgot Password? <Link to="/auth/forgot-password" className=' fw-bold' style={{ color: 'blue' }}>Forgot Password</Link></p>
                    )}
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
