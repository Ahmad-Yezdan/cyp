import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useForm, ValidationError } from '@formspree/react';

export default function Contact() {
  const [state, handleSubmit] = useForm("mvoejkaa");

  if (state.succeeded) {
    return <div className='container mt-5'>
      <div className='row'>
          <div className='col-12'>
            <h2 className='text-center'> Thanks For Contacting Us!</h2>
          </div>
      </div>
      </div>;
  }


  // const checkData = (event) => {
 
  //   const formData = new FormData(event.target);
  //   const fullname = formData.get('fullname');
  //   const email = formData.get('email');
  //   const message = formData.get('message');

  //   if (!fullname  || !email || !message) {
  //     window.notify("Please Fill All Fields", "error");
  //     return;
  //   }

  //   if (fullname.length < 3) {
  //     window.notify("Please Enter a Valid Full Name", "error");
  //     return;
  //   }

  //  handleSubmit();
 
  // };

  return (
    <div className='contact mt-4'>
      <div className='container'>
        <div className='row'>
          <div className='col text-center'>
            <h1 className='text-center fw-bold'>Contcat US</h1>
            <p className='text-center'>We are here to Help</p>

            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13619.717466065207!2d73.0699918!3d31.4160721!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392242bef30a05ed%3A0x39e814b7f874c28d!2sGovernment%20College%20University%20Faisalabad!5e0!3m2!1sen!2s!4v1711088491931!5m2!1sen!2s" width="80%" height="450" style={{ border: '0' }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>


          </div>
        </div>
      </div>

      <div className='container my-3 '>
        <div className='row'>

          <div className='col-12 col-md-6 mt-3'>
            <h2 className='fw-bold timmana-regular'>Contact US</h2>

            <div className='row'>
              <div className='col'>
                <p>Have something to say? We are here to help. Fill up the form or send an email or call phone</p>
              </div>
            </div>

            <div className='row'>
              <div className='col'>
                <p>Government College University Faisalabad <b>(GCUF)</b></p>
              </div>
            </div>
            <div className='row'>
              <div className='col'>
                <p><FontAwesomeIcon icon={faEnvelope} className='mx-1' /><a href="mailto:recipient@gmail.com" className='text-dark' style={{ textDecoration: "none" }}>atlasjaved@gmail.com</a></p>
              </div>
            </div>
            <div className='row'>
              <div className='col'>
                <p><FontAwesomeIcon icon={faEnvelope} className='mx-1' /><a href="ranafaizan486@gmail.com" className='text-dark' style={{ textDecoration: "none" }}>faizan@gmail.com</a></p>
              </div>
            </div>
            <div className='row'>
              <div className='col'>
                <p><FontAwesomeIcon style={{ color: "#25d366" }} icon={faWhatsapp} className='mx-1' /><a href='tel:+923016085929'></a>+923466438906</p>
              </div>
            </div>
            <div className='row'>
              <div className='col'>
                <p><FontAwesomeIcon icon={faPhone} className='mx-1' />+923466438906</p>
              </div>
            </div>

          </div>

          <div className='col-12 col-md-6 mt-4 mt-md-3'>
            <h2 className='fw-bold timmana-regular'>Send Your Message</h2>


            <form onSubmit={handleSubmit}>
              <div className='row mb-2'>
                <div className='col'>
                  <input type='text' id='fullname' className='form-control' placeholder='Full Name' name='fullname' />
                  <ValidationError
                prefix="Name"
                field="fullname"
                errors={state.errors}
              />
                </div>
              </div>


              <div className='row mb-2'>
                <div className='col'>
               
                  <input
                  className='form-control'
                    id="email"
                    type="email"
                    name="email"
                    placeholder='Email'
                  />
                    <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
              />
                </div>
              </div>

              <div className='row mb-2'>
                <div className='col'>
                  <textarea className='form-control'  id="message" name="message" rows={"7"}  placeholder='Your Message'></textarea>
                  <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
              />
                </div>
              </div>
             
              <button className='btn btn-success w-100 text-center text-white fw-bold ' type="submit" disabled={state.submitting}>Send Your Message</button>
            </form>

          </div>

        </div>
      </div>

    </div>
  )
}
