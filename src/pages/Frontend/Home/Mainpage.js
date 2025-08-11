import React, { useState, useContext } from 'react'
import { AuthContext } from '../../../context/AuthContext'
import { setDoc, serverTimestamp, doc } from 'firebase/firestore'
import { firestore } from '../../../config/firebase'
import img1 from '../../../assets/7687657.jpg'
import img2 from '../../../assets/2569.jpg'
import img3 from '../../../assets/3364.jpg'






const initialState = {
  year: '',
  avg_rainfall: '',
  pesticide_tonnes: '',
  avg_temp: '',
  area: "",
  item: ""
}



export default function Mainpage() {

  const { user, isAuthenticated } = useContext(AuthContext)

  const [state, setState] = useState(initialState)

  const [isProcessing, setIsProcessing] = useState(false)
  const [isLoading, setIsloading] = useState(false);
  const [result, setResult] = useState("");
  const [showSpan, setShowSpan] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
  
    if (name === 'year') {
      // Check if value is not numeric, or length is greater than 4, or starts with '0'
      if (value.length > 4 || value.startsWith('0')   ) {
        return;

       
      }
    }else if (name === 'avg_rainfall') {
      // Check if value is not numeric, or length is greater than 4, or starts with '0'
      if ( value.startsWith('0')) {
        return;
      }
    }
    else if (name === 'pesticide_tonnes') {
      // Check if value is not numeric, or length is greater than 4, or starts with '0'
      if (value.startsWith('0')) {
        return;
      }
    }
     else if (name === 'avg_temp') {
      // Regex to allow up to 2 digits, optionally followed by a dot and one digit
      // const regex = /^(\d{1,2}(\.\d{0,1})?)?$/;
      const regex = /^(\d{1,2}(\.\d{1,2})?)?$/;

      if (!regex.test(value) || value.startsWith('0')) {
        return;
      }
    }
  
    setState((s) => ({ ...s, [name]: value }));
  };




  const handlePredictClick = () => {
  
    if (!isAuthenticated || !user.emailVerified) {
      window.notify("You must be a Verified registered user to avail this service.", "error");
      return;
    }

 
    if (!state.year || 
      !state.avg_rainfall ||
      !state.pesticide_tonnes ||
      !state.avg_temp ||
      !state.area ||
      !state.item) {
      window.notify("Please fill all fields correctly.", "error");
      return;
    }

 
    

    
    // if (!state.year || state.year.length !== 4 ) {
    //   window.notify("Please enter a valid 4-digit year that does not start with '0'.", "error");
    //   return;
    // }
    
    // if (!state.avg_rainfall ) {
    //   window.notify("Please enter the average rainfall correctly.", "error");
    //   return;
    // }
    
    // if (!state.pesticide_tonnes) {
    //   window.notify("Please enter the pesticide tonnes.", "error");
    //   return;
    // }
    
    // if (!state.avg_temp) {
    //   window.notify("Please enter the average temperature.", "error");
    //   return;
    // }
    
    // if (!state.area) {
    //   window.notify("Please Select Country.", "error");
    //   return;
    // }
    
    // if (!state.item) {
    //   window.notify("Please Select the Crop Name.", "error");
    //   return;
    // }
    
  
    
    
    const url = "http://127.0.0.1:5555/predict";
    setIsloading(true);
    const jsonData = JSON.stringify(state);
    // const jsonData = state;
    // console.log(jsonData)
    fetch(url, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: jsonData,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((response) => {
        var prediction = String(response);
       
        setResult(prediction);
        setIsloading(false);
        setShowSpan(true);
      })
      .catch((error) => {
        console.error('Error fetching prediction:', error);
        window.notify("Something went wrong in getting prediction.", "error");
        console.log(error);
        setIsloading(false);
      });
  };





  const scrollToForm = () => {
    const formSection = document.getElementById('predictionForm');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


  const handleSubmit = e => {
    e.preventDefault();




    let { year,
      avg_rainfall,
      pesticide_tonnes,
      avg_temp,
      area,
      item, } = state;


    let formData = {
      year,
      avg_rainfall,
      pesticide_tonnes,
      avg_temp,
      area,
      item,
      Result: (Number(result) / 10).toFixed(2),

    }

    formData.dateCreated = serverTimestamp()
    formData.id = window.getRandomId()
    formData.status = "active"
    formData.createdBy = {
      email: user.email,
      uid: user.uid
    }



    createDocument(formData)
  }

  const createDocument = async (formData) => {
    setIsProcessing(true)
    try {
      await setDoc(doc(firestore, "Prediction Data", formData.id), formData);

      window.notify("Your data has been stored.", "success")
    } catch (err) {
      console.error(err)
      window.notify("Something went wrong. Your data can't be predicted.", "error")
    }
    setIsProcessing(false)
  }
  return (

<>




    <div className='predictpage '>

    <div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active" data-bs-interval="3000">
      <img src={img1} style={{ maxHeight: "650px" }} className="d-block w-100" alt="Ai-BOT IMG" />
    </div>
    <div className="carousel-item" data-bs-interval="3000">
      <img src={img3} className="d-block w-100 max-height-500" style={{ maxHeight: "650px" }} alt="..." />
    </div>
    <div className="carousel-item" data-bs-interval="3000">
      <img src={img2} className="d-block w-100 max-height-500" style={{ maxHeight: "650px" }} alt="..." />
    </div>
    <div className="carousel-caption d-flex justify-content-center align-items-center">
      <button className="btn btn-primary fw-bold  w-25 " onClick={scrollToForm}>Predict</button>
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

                  
           
          </div>
        </div>
      </div>


      <div className='container mt-5'>
        <div className='row '>
          <div className='col'>
            <div className='card px-3 aimodel_description'>
              <h1 className='text-center fw-bold text-white'>Training Model Random Forest</h1>
              <p style={{ textAlign: "justify" }}>Random Forest is like a team of decision trees working together to make important decisions. 
              Imagine you have a big problem to solve, like predicting crop yields. Each decision tree in the forest looks at different parts of the problem, 
              like how much rain there was, what type of soil it is, and other important factors. 
              Then, they vote on the best answer. By combining the opinions of many trees, Random Forest can give a more accurate prediction than just one tree alone.
               That's why we use it in our project—it's like having a wise group of trees helping us make the best crop yield predictions!</p>
            </div>
          </div>
        </div>
      </div>

      <div className='container my-4'>
        <div className='row'>
          <div className='col'>

            <div className='card p-4 '>
              <div className='card-content'>
                <div className='row'>
                  <div className='col'>
                    <h1 className='mb-4 fw-bold text-center text-success  timmana-regular'>Lets Predit Your Crop Yield</h1>
                  </div>
                </div>

                <form method="post" id="predictionForm" >
                  <div class="mb-2">
                    <label htmlFor="year" class="form-label fw-bold">Sowing Year <span style={{ color: "red" }}>(Put Value of Year in digits max and min 4 digits allowed eg. 2022)</span></label>
                    <input type="number" class="form-control" id='year' name='year' value={state.year}  min={4} placeholder="Enter Sowing Year" onChange={handleChange} required />

                  </div>

                  <div class="mb-2">
                    <label htmlFor="avg_rainfall" class="form-label fw-bold">Average Rainfall (mm/year) <span style={{ color: "red" }}>(Put Value in digits eg. 1485.112)</span></label>
                    <input type="number" pattern="^([1-9]{1}[0-9]{1})(.\d{1,3})?$" class="form-control" id="avg_rainfall" name="avg_rainfall" value={state.avg_rainfall} placeholder="RainFall" onChange={handleChange} required />
                  </div>

                  <div class="mb-2">
                    <label htmlFor="pesticide_tonnes" class="form-label fw-bold">Pesticide (kg) <span style={{ color: "red" }}>(Put Value in digits eg. 121.280 or 1311.17)</span></label>
                    <input type="number" pattern="^[1-9]{1,}(.\d{1,3})?$" class="form-control" id="pesticide_tonnes" name="pesticide_tonnes" value={state.pesticide_tonnes} placeholder="Pesticides" onChange={handleChange} required />
                  </div>

                  <div class="mb-2">
                    <label htmlFor="avg_temp" class="form-label fw-bold">Temperature(Celsius) <span style={{ color: "red" }}>(in digits max 2 digits allowd eg.45 and in float max 2 digit allowed after point eg.33.62)</span></label><br />
                   
                    <input type="number" class="form-control" id="avg_temp" name="avg_temp" value={state.avg_temp} placeholder="Enter Temperature Example: 23" onChange={handleChange} required />
                  </div>



                  <div className="mb-2">
                    <label htmlFor="area" className="form-label fw-bold">
                      Country
                    </label>
                    <select
                      className=" form-control form-select  mb-3" aria-label="Large select example"
                      id="area" name="area" value={state.area}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Your Country</option>
                      <option value="Albania">Albania</option>
                      <option value="Algeria">Algeria</option>
                      <option value="Angola">Angola</option>
                      <option value="Argentina">Argentina</option>
                      <option value="Armenia">Armenia</option>
                      <option value="Australia">Australia</option>
                      <option value="Azerbaijan">Azerbaijan</option>
                      <option value="Bahamas">Bahamas</option>
                      <option value="Bahrain">Bahrain</option>
                      <option value="Banglades">Banglades</option>
                      <option value="Belarus">Belarus</option>
                      <option value="Belgium">Belgium</option>
                      <option value="Botswana">Botswana</option>
                      <option value="Brazil">Brazil</option>
                      <option value="Bulgaria">Bulgaria</option>
                      <option value="Burkina Faso">Burkina Faso</option>
                      <option value="Burundi">Burundi</option>
                      <option value="Cameroon">Cameroon</option>
                      <option value="Canada">Canada</option>
                      <option value="Central African Republic">Central African Republic</option>
                      <option value="Chile">Chile</option>
                      <option value="Colombia">Colombia</option>
                      <option value="Croatia">Croatia</option>
                      <option value="Denmark">Denmark</option>
                      <option value="Dominican Republic">Dominican Republic</option>
                      <option value="Ecuador">Ecuador</option>
                      <option value="Egypt">Egypt</option>
                      <option value="El Salvador">El Salvador</option>
                      <option value="Eritrea">Eritrea</option>
                      <option value="Estonia">Estonia</option>
                      <option value="France">France</option>
                      <option value="Germany">Germany</option>
                      <option value="Ghana">Ghana</option>
                      <option value="Greece">Greece</option>
                      <option value="Guatemala">Guatemala</option>
                      <option value="Guinea">Guinea</option>
                      <option value="Guyana">Guyana</option>
                      <option value="Haiti">Haiti</option>
                      <option value="Honduras">Honduras</option>
                      <option value="Hungary">Hungary</option>
                      <option value="India">India</option>
                      <option value="Indonesia">Indonesia</option>
                      <option value="Iraq">Iraq</option>
                      <option value="Italy">Italy</option>
                      <option value="Jamaica">Jamaica</option>
                      <option value="Japan">Japan</option>
                      <option value="Kazakhstan">Kazakhstan</option>
                      <option value="Kenya">Kenya</option>
                      <option value="Lebanon">Lebanon</option>
                      <option value="Lesotho">Lesotho</option>
                      <option value="Libya">Libya</option>
                      <option value="Lithuania">Lithuania</option>
                      <option value="Madagascar">Madagascar</option>
                      <option value="Malawi">Malawi</option>
                      <option value="Malaysia">Malaysia</option>
                      <option value="Mali">Mali</option>
                      <option value="Mauritania">Mauritania</option>
                      <option value="Mexico">Mexico</option>
                      <option value="Mozambique">Mozambique</option>
                      <option value="Namibia">Namibia</option>
                      <option value="Nepal">Nepal</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Nicaragua">Nicaragua</option>
                      <option value="Niger">Niger</option>
                      <option value="Norway">Norway</option>
                      <option value="Pakistan">Pakistan</option>
                      <option value="Papua New Guinea">Papua New Guinea</option>
                      <option value="Peru">Peru</option>
                      <option value="Poland">Poland</option>
                      <option value="Portugal">Portugal</option>
                      <option value="Qatar">Qatar</option>
                      <option value="Romania">Romania</option>
                      <option value="Rwanda">Rwanda</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="Senegal">Senegal</option>
                      <option value="Slovenia">Slovenia</option>
                      <option value="South Africa">South Africa</option>
                      <option value="Spain">Spain</option>
                      <option value="Sri Lanka">Sri Lanka</option>
                      <option value="Sudan">Sudan</option>
                      <option value="Suriname">Suriname</option>
                      <option value="Sweden">Sweden</option>
                      <option value="Switzerland">Switzerland</option>
                      <option value="Tajikistan">Tajikistan</option>
                      <option value="Thailand">Thailand</option>
                      <option value="Tunisia">Tunisia</option>
                      <option value="Turkey">Turkey</option>
                      <option value="Uganda">Uganda</option>
                      <option value="Ukraine">Ukraine</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Uruguay">Uruguay</option>
                      <option value="Zambia">Zambia</option>
                      <option value="Zimbabwe">Zimbabwe</option>

                    </select>
                  </div>


                  <div className="mb-2">
                    <label htmlFor="item" className="form-label fw-bold">
                      Crop Name
                    </label>
                    <select
                      className=" form-control form-select  mb-3" aria-label="Large select example"
                      id="item" name="item" value={state.item}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a crop...</option>
                      <option value="Cassava">Cassava</option>
                      <option value="Maize">Maize</option>
                      <option value="Potatoes">Potatoe</option>
                      <option value="Rice, paddy">Rice(paddy)</option>
                      <option value="Sorghum">Sorghum</option>
                      <option value="Soybeans">Soybeans</option>
                      <option value="Sweet potatoes">Sweet potatoes</option>
                      <option value="Wheat">Wheat</option>
                    </select>
                  </div>




                  <div class="my-5 text-center">
                    <button className='btn btn-primary w-100 rounded-pill fw-bold' onClick={handlePredictClick} disabled={isLoading}>
                      {!isLoading ? "Predict Yield"
                        :
                        <div className='spinner-border spinner-border-sm'></div>
                      }
                    </button>
                  </div>

                </form>


                <div className="text-center">
                  <h4>
                    {showSpan && (
                      <span id="prediction">

                        <p className='mt-3'>The Predicted crop yield is <span style={{ color: "green", }} className='fw-bold'> {result} hg</span>  in 2.47 acres</p>
                        <p className='mt-3'>in Kilograms <span style={{ color: "green", }} className='fw-bold'> {(Number(result) / 10).toFixed(2)} Kg</span>  in 2.47 acres</p>



                        <div className="text-center mt-3">
                          <button className="btn btn-primary" onClick={handleSubmit} disabled={isProcessing}>{!isProcessing ? "Save Data to Dashboard" : <div className="spinner-border spinner-border-sm"></div>}</button>
                        </div>


                      </span>
                    )}
                  </h4>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

    </div>


</>

  )
}







