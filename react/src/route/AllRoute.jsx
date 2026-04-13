import React, { useEffect } from 'react'
import { Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import Login from '../pages/login'
import Profile from '../pages/Profile'
import Logout from '../pages/LOgout'
import User from '../pages/Users'
import AddUser from '../pages/AddUser'
import Protacted from '../pages/protected'
import Header from '../component/Header'

const AllRoutes = () => {
  return (
  <>
    <Header/>
    <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/' element={<Protacted />}>
          <Route path='/profile' element={<Profile />} />
          <Route path='/user' element={<User />} />
          <Route path='/add' element={<AddUser />} />
          <Route path='edit/:id' element={<AddUser />} />

          <Route path='/logout' element={<Logout />} />
        </Route>

    </Routes>
  </>
  )

}

export default AllRoutes


