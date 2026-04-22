import React, { useState } from 'react'
import '../pages/Auth.css'
import { useNavigate } from 'react-router-dom';


const UserLoginRegisterPart2 = () => {

 const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('login');
  const [Username , setUsername] = useState("")
  const [EmailForRegisteration , setEmailForRegisteration] = useState("")
  const [PasswordForRegisteration , setPasswordForRegisteration] = useState("")
  const [EmailForLogin , setEmailForLogin] = useState("")
  const [PasswordForLogin , setPasswordForLogin] = useState("")
  const [ErrorMessage,setErrorMessage] = useState("")

 // console.log({Username:Username,Email:EmailForRegisteration,Password:PasswordForRegisteration})

   console.log({Email:EmailForLogin,Password:PasswordForLogin})

  const registerTheUserNow = () =>{
   // here we will rend the data .. to our backend .. and our backend will register our entry with that data ...


   // le karta hoon change make ... okkk 

   // ab dekhte hian 

    fetch('http://localhost:5000/users/register', {
    method: 'POST',
    headers: {
    'Content-Type': 'application/json'
    },
    body: JSON.stringify({Username:Username,Email:EmailForRegisteration,Password:PasswordForRegisteration})
    })
    .then(response => response.json())
    .then(data => {
    console.log('Success:', data);
    })
    .catch(error => {
    console.error('Error:', error);
    });

  }

  const loginTheUser = () => {
     // here we will match the email and password ... from our collection of alreay registers users

       fetch('http://localhost:5000/users/login', {
    method: 'POST',
    headers: {
    'Content-Type': 'application/json'
    },
    credentials: 'include',  // 🔥 MUST include this
    body: JSON.stringify({Email:EmailForLogin,Password:PasswordForLogin})
    })
    .then(async response =>{ 
       
     //   const size = Object.keys(data.err).length;

       if(!response.ok){

         var data = await response.json()
        console.log(data)
        
       const size = Object.keys(data.err).length;

         if(size==2){
          throw new Error('Both email and password are incorrect')
        }
       else if(size == 1 && data.err[0].path == "Email"){
          throw new Error('Email is invalid')
        }
        else if(size == 1 && data.err[0].path == "Password"){
          throw new Error('Password is invalid')
        }
      
      }
      else{
        return response.json()
      }
     }
    )
   
    .then(data => {
    console.log('Success:', data);
    navigate('/userDashboard')
    })
    .catch(error => {
    console.log('Error:', error.message); 
     // error message contains the error message that we thrown few seconds ago ..based on the condition...

      setErrorMessage(error.message)

     if(error.message == "Cannot convert undefined or null to object" ){
      setErrorMessage("Email is invalid")
     }

    });

  }

  return (

 //   <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
       <div style={{ display: 'flex', justifyContent: 'center', marginTop: '-20px' }}>

       <div className='KYU'>

    <div className="auth-container1">
  
        {/* Tab Bar */}
        <div className="auth-tabs">
          <div
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}   // to ative that thing .. but what ????
            onClick={() => setActiveTab('login')}
          >
            LOGIN
          </div>
          <div
            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            REGISTER
          </div>
        </div>

        {/* Overlapping Forms */}
        <div className="auth-forms">
          <div className={`auth-form login-form ${activeTab === 'login' ? 'show' : 'hide'}`}>
            <h2>Login</h2>
            <input onChange={(e)=>setEmailForLogin(e.target.value)}  className='inp' type="email" placeholder="Email" />
            <input onChange={(e)=>setPasswordForLogin(e.target.value)} className='inp' type="password" placeholder="Password" />
            <h5>{ErrorMessage}</h5>
            <button onClick={loginTheUser} className='button-x'>Login</button>
          </div>

          <div className={`auth-form register-form ${activeTab === 'register' ? 'show' : 'hide'}`}>
            <h2>Register</h2>
            <input onChange={(e)=>setUsername(e.target.value)} className='inp' type="text" placeholder="Username" />
            <input onChange={(e)=>setEmailForRegisteration(e.target.value)} className='inp' type="email" placeholder="Email" />
            <input onChange={(e)=>setPasswordForRegisteration(e.target.value)} className='inp' type="password" placeholder="Password" />
            <button onClick={registerTheUserNow} className='button-x'>Register</button>
          </div>
        </div>
      </div>
      </div>
     </div>
  );
};

export default UserLoginRegisterPart2;
    
  