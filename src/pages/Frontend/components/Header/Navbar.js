import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../../../../context/AuthContext'
import { signOut } from 'firebase/auth'
import { auth, firestore } from '../../../../config/firebase'
import { faArrowLeft, faRightFromBracket, faUserPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { doc, setDoc } from 'firebase/firestore'
import gclogo from "../../../../assets/gcuf_logo_2.png"
import botlogo from "../../../../assets/bot_logo.png"


export default function Navbar() {


  const { isAuthenticated, dispatch } = useContext(AuthContext)  //state hmmey object return kry gi 
  //dispatch function return kry ga
  const [isProcessing, setIsProcessing] = useState(false)

  // console.log("State-->",state)
  // console.log("Dispatcher-->",dispatch)

  const updateIsOnlineStatus = async (userId, isOnline) => {
    try {
      const userRef = doc(firestore, "Users", userId);

      await setDoc(userRef, {
        isOnline: isOnline
      }, { merge: true }); // Use merge option to avoid overwriting existing data

      console.log("User online status updated successfully.");
    } catch (error) {
      console.error("Error updating user online status:", error);
    }
  };



  const handleLogout = async () => {
    setIsProcessing(true)
    await updateIsOnlineStatus(auth.currentUser.uid, false);
    signOut(auth)
      .then(() => {
        dispatch({ type: "LOGOUT" })
        localStorage.clear();
        window.notify("Logged Out", "success")
      })
      .catch((err) => {
        console.error(err)
        window.notify("Something went wrong", "error")

      })
      setIsProcessing(false)

  }
  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark">
      <div className="container">
      <div className=' navbar-collapse d-flex justify-content-center justify-content-md-start' >
            <a href="https://gcuf.edu.pk/" target='_blank'>
              <img src={gclogo} alt='GCUF logo' style={{ height: '70px' }}  />
            </a>
          </div>
 
          <Link to="/" className="navbar-brand" > <img src={botlogo} alt="logo" style={{ height: '80px', width: 'auto', marginTop: "0" }} /></Link>
         
    
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse text-center" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 nav-tabs h5">
      
            <li className="nav-item ">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" >About</Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link" >Contact Us</Link>
            </li>
            <li className="nav-item">
              {isAuthenticated ?
                <Link to="/dashboard" className="nav-link  fw-bold" id='navlink-dshbrd'  >Dashboard</Link>
                :
                <></>
              }
            </li>
          </ul>


          <div className="d-flex justify-content-center  ">
            {!isAuthenticated
              ? <>
                <Link to="/auth/login" className="btn btn-success me-2 fw-bold" style={{paddingLeft:"20px", paddingRight:"30px"}}><FontAwesomeIcon icon={faRightFromBracket} className='mx-2' />Login</Link>
                <Link to="/auth/register" className="btn btn-info fw-bold" ><FontAwesomeIcon icon={faUserPlus}  className='mx-2'/>Sing-up</Link>
              </>

              : <>
                <button className='btn btn-outline-danger timmana-regular px-3' onClick={handleLogout}>
                {!isProcessing
                          ?
                         <> <FontAwesomeIcon icon={faArrowLeft} className='mx-1' />Logout</>
                          : <div className='spinner-grow spinner-grow-sm'></div>
                        }
                  
                 </button>
              </>}

          </div>
        </div>
      </div>
    </nav>
  )
}
