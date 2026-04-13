import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Profile = () => {
  let [user, setuser] = useState({})
  useEffect(()=>{
    axios
    .get("https://api.escuelajs.co/api/v1/auth/profile", {
      headers : { Authorization : `Bearer ${localStorage.getItem("token")}`}
    })
    .then(response=>{
      setuser(response.data);
    })

  },[])


  return (
    <div className='w-100 mx-auto h-120 m-10 bg-[#FFD6A6]'>
      <h1 className='text-center text-black text-3xl p-3'>Your Profile</h1>
      <div className='flex p-4 flex-wrap'>

<div className='m-3 p-3 flex-col '>
        <img src={user.avatar} className='w-50 h-25 justify-center'/>
        

</div>


        <p className='w-30 mx-5 my-3'>Full Name</p>
        <p className='w-30 mx-5 my-3'>{user.name}</p>
        <p className='w-30 mx-5 my-3'>Email</p>
        <p className='w-30 mx-5 my-3'>{user.email}</p>
        <p className='w-30 mx-5 my-3'>Role</p>
        <p className='w-30 mx-5 my-3'>{user.role}</p>
        
      </div>
    </div>
  )
}

export default Profile