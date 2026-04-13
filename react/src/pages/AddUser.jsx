

import React, { useEffect } from 'react'
import axios from 'axios';
import { useFormik } from 'formik'
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'
const AddUser = () => {
   let param= useParams();
  let navigate = useNavigate();
  let [user,setuser] = useState({
    
         name: "",
      contact: "",
      city: "",
      address: ""
       
  })



 useEffect(() => {
  if (param.id) {
    axios
      .get("http://localhost:3000/users/" + param.id)
      .then((response) => {
        setuser(response.data);
      });
  }
}, [param.id]);




  let addfrm= useFormik({
    enableReinitialize : true,
    initialValues: user,




    onSubmit: (FormData) => {
  if (param.id) {
    axios
      .put("http://localhost:3000/users/" + param.id, FormData)
      .then(response => {
        navigate("/user")   // ✅ FIX
      })
  } else {
    axios
      .post("http://localhost:3000/users", FormData)
      .then(response => {
        navigate("/user")
      })
  }
}
    // onSubmit : (FormData)=>{
    //   if(param.id){
    //          axios
    //     .put("http://localhost:3000/users/"+ param.id,FormData)
    //     .then(response=>{  
    //        setuser(response.data)   
    //     })
    //   }else{
    //       axios
    //     .post("http://localhost:3000/users",FormData)
    //     .then(response=>{
    //        navigate("/user")
    //     })
    //   }
    // }
  })
  return (
   <>


        <div className='w-fit h-fit m-auto  justify-center align-middle '>
<div className='h-140 w-150 m-auto p-3 justify-center  bg-[#E5EEE4] '>

<form  className="  justify-center m-40" onSubmit={addfrm.handleSubmit}>
    <h4 className='font-bold p-2 m-4 text-2xl'> {param.id ? 'Edit' : 'Add'} user</h4>

<input type='text' className="border-2 m-2 p-2  "  value={addfrm.values.name} name='name' onChange={addfrm.handleChange}  placeholder='Enter  your name'/><br/>
<input type='text' className="border-2 m-2 p-2 " value={addfrm.values.city} name='city' onChange={addfrm.handleChange}  placeholder='Enter  your city'/><br/>
<input type='text' className="border-2 m-2 p-2 " value={addfrm.values.contact} name='contact' onChange={addfrm.handleChange}  placeholder='Enter  your conatact'/><br/>
<input type='text' className="border-2 m-2 p-2 " value={addfrm.values.address} name='address' onChange={addfrm.handleChange}  placeholder='Enter  your addtess'/><br/>

<button  type='submit' className='bg-amber-300 w-40 rounded-2xl p-3 m-4'>{param.id ? 'Edit' : 'Add'} user</button>



</form>


    </div>
</div>

  
  
   </>
  )
}

export default AddUser


