import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

  const navigate=useNavigate()
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  // 3 state to show what is happening
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")
  //create the function to handle submit
  const handlesubmit=async(e)=>{
    e.preventDefault()
    //upload loading state
    setLoading("Please wait...")

    const formData=new FormData()
    formData.append("email",email)
    formData.append("password",password)

    try {
      const response=await axios.post("http://mambastanley.alwaysdata.net/api/signin",formData)
      
    if(response.data.user){
      setLoading("")
      setSuccess(response.data.Message)
      navigate("/getproduct     ")
    }
    else{
      setLoading("")
      setSuccess("")
      setError(response.data.Message)
    }
    } catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.Message)
    }

  }
  return (
    <div className='row mt-4 justify-content-center'>
      <div className='col-md-6 card shadow p-4'>
        <form action="" onSubmit={handlesubmit}>
          <h2>Sign in</h2>
          {/* bind the state */}
          <h2 className='text-warning'>{loading}</h2>
          <h2 className='text-success'>{success}</h2>
          <h2 className='text-danger'>{error}</h2>
          <input type="Email" placeholder='Enter Email' className='form-control' onChange={(e)=>setEmail(e.target.value)}required/><br />
          <input type="Password" placeholder='Enter Password' className='form-control' onChange={(e)=>setPassword(e.target.value)} required/><br />
          <input type="submit" value="Signin" className='btn btn-outline-primary w-100'/>
        </form>
          Don't have an account?<Link to="signup">Sign up</Link>
          
      </div>
        
    </div>
  )
}

export default Signin