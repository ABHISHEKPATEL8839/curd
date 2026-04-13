  import React, {useContext} from 'react'
import { Navigate } from 'react-router-dom'
import AuthContext from '../context/Authcontext'

const LOgout = () => {


    
      let isLoggedIn = useContext(AuthContext);
  isLoggedIn[1](false);
  localStorage.removeItem("token")
  return (
  <>
  


  
    <Navigate to="/" />
 
  
  </>
  )
}

export default LOgout