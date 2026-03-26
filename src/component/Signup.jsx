import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // declare the four states to hold data

  const[username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[phone,setPhone]=useState("")


  //create the 3 states
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // create the function to handle data submission
  const handlesubmit=async(e)=>{
    
    e.preventDefault()
    setLoading("Please wait...")

    //create a form data
    const formData=new FormData()
    formData.append("Username",username)
    formData.append("Email",email)
    formData.append("Password",password)
    formData.append("Phone",phone)

    //submit the details
    try {
    const response=await axios.post("http://mambastanley.alwaysdata.net/api/signup",formData)
      setSuccess(response.data.Message)
      setLoading("")
      console.log(response);
      
    } catch (error) {
      setError(error.Message)
      setLoading("")
    }



  }


  return (
    <div className='row mt-4 justify-content-center'>
      <div className="col-md-6 card shadow p-4">
        <h1 className='text-success'>Log in</h1>
        <h2 className='text-primary'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
        {/* create a form */}
        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder='Enter Username' className='form-control' onChange={(e)=>setUsername(e.target.value)} require/><br />
          {/* input for email */}
          <input type="Email" placeholder='Enter Email' className='form-control' onChange={(e)=>setEmail(e.target.value)} require/><br />
          <input type="Password" placeholder='Enter Password' className='form-control' onChange={(e)=>setPassword(e.target.value)} require/><br />
          <input type="Phone " placeholder='Enter Phone' className='form-control' onChange={(e)=>setPhone(e.target.value)} require/><br />
          {/* create a submit button */}
          <input type="submit" value="Signup" className='btn btn-outline-danger w-100'/>
        </form>
        Already have an account? <Link to="/signin">Signin</Link>
      </div>
        
    </div>
  )
}

export default Signup



                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   














