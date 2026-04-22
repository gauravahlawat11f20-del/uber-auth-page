import React from 'react'
import { useState } from 'react';

const ContactRegisterPage = () => {

  const [activeTab, setActiveTab] = useState('login');

  const [userMobile,setuserMobile] = useState('')
   const [userUsername,setuserUsername] = useState('')

  const [captainMobile,setcaptainMobile] = useState('')
   const [captainUsername,setCaptainUsername] = useState('')

  const [respFromUser , setRespFromUser] = useState()

  const handleUserMobile = () =>{

  console.log(userMobile,userUsername)

  fetch('http://localhost:5000/users/registerContact' , {
    method:"POST",
     headers: {
    'Content-Type': 'application/json'
    },
    body: JSON.stringify({contact:userMobile , username:userUsername , who:"userDashboard"})
  })     // our fetch function is out now ... now lets write .then code and try to fetch some responses

   .then(async response=>{
    const data = await response.json();
    if(response.ok){
      return data
    }
    else{
    throw new Error( JSON.stringify(data.errorr.errors[0].msg) //|| "we couldnt registers your request..."
      )
    }
   })   // response is the response we got from our backend ... we have return response.json() which will shown as data .. in next then function ..

   .then(data => {
     console.log(data)
   })  //  just get the data ... from response.json() ... and console log it .. and now its time for my fatch statement ..
   .catch(error => console.log(error));
    // so heres our catch stament .. and it gonna a throw a kind of error .. something bad happened in out uupper .then function 
  };

  const handleCaptainMobile = () =>{

     console.log(captainMobile)

      console.log(captainMobile)

  fetch('http://localhost:5000/captains/registerCaptainContact' , {
    method:"POST",
     headers: {
    'Content-Type': 'application/json'
    },
    body: JSON.stringify({contact:captainMobile , username:captainUsername , who:"captain"})
  })     // our fetch function is out now ... now lets write .then code and try to fetch some responses

   .then(async response =>{
      const data = await response.json();
    if(response.ok){
      return response.json()
    }
    else{
    throw new Error(JSON.stringify(data) || "we couldnt registers your request...")
    }
   })   // response is the response we got from our backend ... we have return response.json() which will shown as data .. in next then function ..

   .then(data => {
     console.log(data)
   })  //  just get the data ... from response.json() ... and console log it .. and now its time for my fatch statement ..
   .catch(error => console.log(error));
    // so heres our catch stament .. and it gonna a throw a kind of error .. something bad happened in out uupper .then function 
  }

  return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '-20px' }}>

       <div className='KYU'>

    <div className="auth-container1">
  
        {/* Tab Bar */}
        <div className="auth-tabs">
          <div
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}   // to ative that thing .. but what ????
            onClick={() => setActiveTab('login')}
          >
            USER
          </div>
          <div
            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            CAPTAIN
          </div>
        </div>

        {/* Overlapping Forms */} 
        <div className="auth-forms">
          <div className={`auth-form login-form ${activeTab === 'login' ? 'show' : 'hide'}`}>
            <h2>USER</h2>

            <input onChange={(e)=>setuserMobile(e.target.value)}  className='inp' type="number" placeholder="Enter your Mobile number" />
            <input onChange={(e)=>setuserUsername(e.target.value)}  className='inp' type="text" placeholder="Enter your Username" />
           
            <button onClick={handleUserMobile} className='button-x'>Register</button>

            <h5></h5>

          </div>

          <div className={`auth-form register-form ${activeTab === 'register' ? 'show' : 'hide'}`}>
            <h2>CAPTAIN</h2>

            <input onChange={(e)=>setcaptainMobile(e.target.value)}   className='inp' type="number" placeholder="Enter yor Mobile number" />
            <input onChange={(e)=>setCaptainUsername(e.target.value)}  className='inp' type="text" placeholder="Enter your Username" />

            <button onClick={handleCaptainMobile} className='button-x'>Register</button>

              <h5></h5>

          </div>
        </div>
      </div>
      </div>
     </div>
  )
}

export default ContactRegisterPage