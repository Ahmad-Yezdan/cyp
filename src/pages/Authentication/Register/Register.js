import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword,sendEmailVerification,updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, firestore } from '../../../config/firebase'
import { AuthContext } from '../../../context/AuthContext';
import botlogo from "../../../assets/bot_logo.png"

export default function Register() {

  const initialState = { email: "", password: "", fname:"", lname:"" }

  const {dispatch} = useContext(AuthContext)
  const [state, setState] = useState(initialState)
  const [isProcessing, setIsProcessing] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setState(s => ({ ...s, [e.target.name]: e.target.value }))
  }

  const handleRegister = async (e) => {
    e.preventDefault()

    let { email, password , fname, lname } = state

    if(!email){
      window.notify("Email can't be left empty","error")
      return
    }

    if(!fname || fname.length<3){
      window.notify("Enter First Name Correctly","error")
      return
    }

    if(!password || password.length<8 || password.length>16 ){
      window.notify("Password must be at least 8 to 16 characters","error")
      return
    }
    fname=fname.trim()
    lname=lname.trim()
    

    setIsProcessing(true)

    try {
      // Create user with email and password
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      dispatch({ type: "LOGOUT"});
 
      // Set user display name
      await updateDisplayName(userCredential.user, fname, lname);
      
       await sendEmailVerification(auth.currentUser)
      // Add user data to Firestore
      await addDocument(userCredential.user);
       
      // Dispatch login action
      // dispatch({ type: "LOGIN"});

      window.notify("Account Created Successfully Email Verfication Link Sent to Your Email.", "success");
     
    } catch(error) {
      console.error(error);
      window.notify(error.message,"error");
    }

    setIsProcessing(false)
  }

  const updateDisplayName = async (user, fname, lname) => {
    try {
      await updateProfile(user, {
        displayName: `${fname} ${lname}`
      });
    } catch(error) {
      console.error(error);
    }
  }

  const addDocument = async (user) => {
    try {
      await setDoc(doc(firestore, "Users", user.uid), {
        firstName: state.fname,
        lastName: state.lname,
        fullname: state.fname + " " + state.lname,
        uid: user.uid,
        email: user.email,
        isOnline: true 
      });
    } catch(err) {
      console.error(err);
      window.notify(err.message,"error");
    }
    navigate('/auth/login');
  }



  return (
    <div className='auth'>
      <div className='container'>
        <div className='row'>
          <div className='col-12 col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-3'>
            <div className='card p-2 p-md-3 p-lg-4 '>
              <div className='card-content'>
                <div className='row'>
                  <div className='col'>
                    <h3 className='mb-4 fw-bold'>Register</h3>
                  </div>
                </div>

                <form onSubmit={handleRegister}>
                  <div className='row mb-3'>
                    <div className='col'>
                      <label htmlFor='email'>Email</label>
                      <input type='email' className='form-control' placeholder='Email' name='email' onChange={handleChange} />
                    </div>
                  </div>
                  <div className='row mb-3'>
                    <div className='col'>
                      <label htmlFor='fname'>First Name</label>
                      <input type='text' className='form-control' placeholder='First Name' name='fname' onChange={handleChange} />
                    </div>
                  </div>
                  <div className='row mb-3'>
                    <div className='col'>
                      <label htmlFor='lname'>Last Name</label>
                      <input type='text' className='form-control' placeholder='Last Name (optional)' name='lname' onChange={handleChange} />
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
                      <button className='btn w-100 fw-bold' disabled={isProcessing}>
                        {!isProcessing ? "Register" : <div className='spinner-grow spinner-grow-sm'></div>}
                      </button>
                    </div>
                  </div>
                </form>

                <div className='row mb-3 d-flex justify-content-between'>
                  <div className='col-md-6 mt-5'>
                    <p className='mb-0'>Already have an Account? <Link to="/auth/login" className=' fw-bold' style={{color:'green'}}>Login</Link></p>
                  </div>
                  <div className='col-md-6'>
                    <Link to="/">
                      <img src={botlogo} alt="logo" style={{ height: '100px', width: 'auto', float: 'right' }} />
                    </Link>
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
