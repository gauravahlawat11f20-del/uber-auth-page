import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import UserLoginandRegister from './pages/UserLoginandRegister'
import CapLoginAndRegister from './pages/CapLoginAndRegister'
import UserLoginRegisterPart2 from './pages/UserLoginRegisterPart2'
import UserDashboard from './pages/UserDashboard'
import ContactRegisterPage from './pages/ContactRegisterPage'

const App = () => {
  return (
    <div>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/user' element={<UserLoginandRegister/>}/>
      <Route path='/captainPage' element={     <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>  <CapLoginAndRegister/>  </div>}/>
      <Route path='/userPage' element={  <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>     <UserLoginRegisterPart2/> </div>  }/>
      <Route path='/userDashboard' element={   <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}> <UserDashboard/>  </div> }/>
       <Route path='/contactRegisterPage' element={  <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>   <ContactRegisterPage/> </div>  }/>
    </Routes>
    </div>
  )
}

export default App


