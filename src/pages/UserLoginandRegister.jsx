import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom' // some basics hooks are there eto confort us .. for our frontend 
// cuz its generally considered .. heavier if we write the same thing with just html,css and js


const UserLoginandRegister = () => {

  const [phone,setPhone] = useState()  // state to change something in our return block just after it got changed by us using its 
  // setPhone function ..


const handePhoneClick = ()=>{
     fetch("http://localhost:5000/users/phone", {
    method:"POST",  // shows on which kind of API this fetch is hitting ... get or post 
    headers:{
          'Content-Type': 'application/json' // dont know but .. this has to be there
    },
    body:JSON.stringify({contact:phone}),
    credentials: "include"   // 👈 important
  // these helps us to store the token in our cookie ... in browser ..
  //if we dont include these credential then from out backend .... our frontend will not 
  // accept any token to store in our cookie ...
  })   //  fetch


  .then(async response =>{
    var data =await response.json()
    if(response.ok){
      return data
    }
    else{
      throw new Error(JSON.stringify(data) || "cant getting the response dont know why ...")
    }
  })

  .then(data =>{  // data will be returned in this new .then statement ...
    console.log((data))
    navigate(`/${data.data.who}`)
  })
  .catch(error=>console.log(error))

}




  const navigate = useNavigate()

  const theUserPage = ()=>{
    navigate('/userPage')
  }

  const theCaptainPage = ()=>{
     navigate('/captainPage')
  }

  const theMobilePage = () =>{
    navigate('/contactregisterPage')
  }

  return (
       <div className="container">
      <div className="login-box">
        <h2 className="heading">Welcome</h2>
        
        <label htmlFor="mobile" className="label">Mobile Number</label>
        <input
          type="text"
          id="mobile"
          className="input"
          placeholder="Enter mobile number"
          onChange={(e)=>setPhone(e.target.value)}
        />

        <button onClick={handePhoneClick} className="continue-btn">Continue</button>

        <div className="divider"></div>

        <button className="wide-btn user-btn" onClick={theUserPage}>Register/Login Page for USER</button>
        <button className="wide-btn captain-btn" onClick={theCaptainPage}>Register/Login Page for CAPTAIN</button>
        <button className="mobile-btn" onClick={theMobilePage}>Direct register with Contact</button>
      </div>
    </div>
  )
}

export default UserLoginandRegister