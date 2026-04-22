import React, { useState } from 'react'
import {useNavigate} from "react-router-dom"

const Home = () => {

  const navigate = useNavigate() // and you can use navigate a a function now //

 const [value , setValue] = useState("")

 const [animate,setAnimate] = useState(false)

  const proceed = ()=>{
    navigate('/user')
  }

  const circle1 = () =>{
   var translate = 300
   setValue(translate)

  var image1 = document.getElementById('image1')
  var image2 = document.getElementById('image2')
  var image3= document.getElementById('image3')

  image1.style.transform = `translateX(0px)`
  image2.style.transform = `translateX(0px)`
  image3.style.transform = `translateX(0px)`

   setAnimate(false)

  }

   const circle2 = () =>{

    
   var translate = 300
   setValue(translate)

   var count = 2

  var image1 = document.getElementById('image1')
  var image2 = document.getElementById('image2')
  var image3= document.getElementById('image3')

  image1.style.transform = `translateX(-350px)`
  image2.style.transform = `translateX(-350px)`
  image3.style.transform = `translateX(-350px)`

  image1.style.transition = 'transform 0.5s ease';
  image2.style.transition = 'transform 0.5s ease';
  image3.style.transition = 'transform 0.5s ease';

   setAnimate(false)
    
  }

   const circle3= () =>{

  var image1 = document.getElementById('image1')
  var image2 = document.getElementById('image2')
  var image3= document.getElementById('image3')

  image1.style.transform = `translateX(-700px)`
  image2.style.transform = `translateX(-700px)`
  image3.style.transform = `translateX(-700px)`

  image1.style.transition = 'transform 0.5s ease';
  image2.style.transition = 'transform 0.5s ease';
  image3.style.transition = 'transform 0.5s ease';

  setAnimate(true)
    
  }

  return (
     <div className="main-container">


      <div id='image1' className="top-box">

       <div className="top-bar">
          <div className="left-time">
            <span className="time">12:30 PM</span>
            <span className="emoji">😊</span>
          </div>
          <div className="right-icons">
            <span>📶</span>
            <span>🔋</span>
            <span>🌐</span>
          </div>
        </div>
        <div className="logo-area">
          <h1 className="logo">YUBer</h1>
          <p className="subtitle">enjoy summer 🌿</p>
        </div>

         </div>

           <div className='three-buttons'>
          <button onClick={circle1}></button>
          <button onClick={circle2}></button>
          <button onClick={circle3}></button>
        </div>


        

        <div id='image2' className='top-box1'>

           <div className="top-bar">
          <div className="left-time">
            <span className="time">12:30 PM</span>
            <span className="emoji">😊</span>
          </div>
          <div className="right-icons">
            <span>📶</span>
            <span>🔋</span>
            <span>🌐</span>
          </div>
        </div>
        <div className="logo-area">
          <h1 className="logo">YUBer</h1>
          <p className="subtitle">enjoy summer 🌿</p>
        </div>

        </div>



        <div id='image3' className={`top-box2 ${animate == true ? 'animate' : ""}`}>

           <div className="top-bar">
          <div className="left-time">
            <span className="time">12:30 PM</span>
            <span className="emoji">😊</span>
          </div>
          <div className="right-icons">
            <span>📶</span>
            <span>🔋</span>
            <span>🌐</span>
          </div>
        </div>
        <div className="logo-area">
          <h1 className="logo">YUBer</h1>
          <p className="subtitle">enjoy summer 🌿</p>
        </div>



         <div className="slide-text">
          <h2>Welcome to Yuber</h2>
           <div>
            <input className='FAQs-search-bar' placeholder='search FAQs'/>
           </div>
        
          <ul >
     <li className='list-1'>🔍 Search for guides & FAQs</li>
    <li className='list-2'>🎓 Learn how to use key features</li>
     <li className='list-3'>💬 Contact support directly</li> 
     </ul>


     <div className='contact-sec-help'>
     <p className='contact-help'> Need more help? <a href="/contact">Contact us</a></p>
     <p className='email-us-to'>or email us at </p>
     <p className='email'>support@yourapp.com</p>
      </div>

   
          </div>


        </div>



      <div className="bottom-box">
        <h2 className="get-started">Get started with YUBer</h2>
        <button onClick={proceed} className="continue-btnx">Continue</button>
      </div>
    </div>
  )
}

export default Home