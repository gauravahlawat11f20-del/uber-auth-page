import React, { useEffect, useState} from 'react'

const UserDashboard = () => {

    const [User,setUser] = useState()

  useEffect(()=>{
  fetch('http://localhost:5000/users/dashboard', {
      method: 'GET',
      credentials: 'include', // ⬅️ VERY IMPORTANT: allows cookies to be sent
      // credentials: 'include' allows the browser to accept and store cookies (like the token) that
      //  the backend sends, and also send those cookies back to the backend in future requests.
      headers: {
        'Content-Type': 'application/json',
      }
    })
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      return res.json();
    })
    .then(data =>{

     setUser(data);


      console.log('Dashboard:', data);
    })
    .catch(err => {
      console.error('Fetch error:', err);
    });
  },[])  // got triggered when user land on the DASHBOARD

  return (

        <div className='real-dashboard'>

        <div className="dashboard-daba">
      <header className="dashboard-header">
:
       
       <div className="user-info">
    <h3 className="user-name">{User?User.User_For_Dashboard.Username||User.User_For_Dashboard.username:"loading"}</h3>   
    <div className="user-rating">⭐ 4.9</div>  
  </div>


        <img
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
          alt="Uber Logo"
          className="uber-logo"
        />
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="User Avatar"
          className="avatar"
        />
      </header>

      <section className="dashboard-body">
        <h2>{User?`Hello ${User.User_For_Dashboard.Username}!`:'waiting'}</h2>
        <p>Where are you going?</p>
        <input
          type="text"
          placeholder="Enter destination..."
          className="destination-input"
        />

        <div className="action-buttons">
          <button className="action-btn">📅 Scheduled</button>
          <button className="action-btn">💳 Wallet</button>
        </div>

        <div className="recent-trip">
          <h3>Last Ride</h3>
          <p>From: Connaught Place</p>
          <p>To: Gurgaon Sector 22</p>
        </div>

         <div className="wide-options">
     <div className="option-card">
    <span className="option-icon">⚙️</span>
    <span className="option-text">Settings</span>
  </div>
  <div className="option-card">
      <span className="option-icon">💬</span>
    <span className="option-text">Messages</span>
  </div>
   </div>

      </section>

      <footer className="dashboard-footer">
        <button>🏠 Home</button>
        <button>🔍 Search</button>
        <button>🧍 Account</button>
      </footer>
    </div>
    </div>
  )
}

export default UserDashboard