import React, { useEffect, useState } from 'react'
import AllRoute from './route/AllRoute'
import Authcontext from './context/Authcontext'
const App = () => {

let isLoggedIn=useState(false)

useEffect(()=>{
if( localStorage.getItem("token")){

  isLoggedIn[1](true)
}
},[])

  return (
   <>
<Authcontext.Provider value={isLoggedIn}>

   <AllRoute/>
  </Authcontext.Provider>
   </>
  )
}

export default App


