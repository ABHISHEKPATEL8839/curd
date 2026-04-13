import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Users = () => {

let [user,setuser]=useState([])

useEffect(()=>{
axios.get("http://localhost:3000/users")
.then(Response=>{
    setuser(Response.data)
})
},[])
let userdel=(stu)=>{
    axios.delete("http://localhost:3000/users/"+stu.id)
    .then(Response=>{
        setuser(prev=>prev.filter(item=>item.id != stu.id))
    })
}

let navigate=useNavigate()
let useredit=(stu)=>{
    navigate("/edit/"+stu.id)
    
}

  return (
    <>
    <div className='w-fit h-fit m-auto my-6'>
        <NavLink to="/add" className='py-2 px-4  bg-[#EAE6BC] text-white text-xl m-6'>Add user</NavLink>

<br/>
<br/>

<div className='h-150 w-150 m-auto p-3 bg-[#E5EEE4]'>
<table className='table-auto'>
<tr>
    <th className='m-5 p-3'>#</th>
    <th className='m-5 p-3'>name</th>
    <th className='m-5 p-3'>city</th>
    <th className='m-5 p-3'>contact</th>
    <th className='m-5 p-3'>address</th>
    <th className='m-5 p-3'>DELETE</th>


</tr>
<tbody>
{
    user.map((item,index)=><tr>
        <td>{index+1}</td>
        <td>{item.name}</td>
        <td>{item.city}</td>
        <td>{item.contact}</td>
        <td>{item.address}</td>
{/* <button onClick={()=>navigate("/edit/"+item.id)} className='btn btn-warning'>Edit</button> */}

    <td><button className='bg-amber-800 p-3 m-3 rounded-2xl' onClick={()=>userdel(item)}>DELETE</button></td>
    <td><button className='bg-amber-800 p-3 m-3 rounded-2xl' onClick={()=>navigate("/edit/"+item.id)}>EDIT</button></td>



    </tr>)
}


</tbody>






</table>





</div>
    </div>
    
    
    
    </>
  )
}

export default Users

