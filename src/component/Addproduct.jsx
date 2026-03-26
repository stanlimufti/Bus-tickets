import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {
  const [productname,setProductname]=useState("")
  const [productdescription,setProductdescription]=useState("")
  const [productcost,setProductcost]=useState("")
  const [productphoto,setProductphoto]=useState("")
  const [busdestination,setBusdestination]=useState("")

  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  const handlesubmit=async(e)=>{
    e.preventDefault()

    //setLoading
    setLoading("Please wait...")

    //create a form data
    const formData=new FormData()
    formData.append("product_name",productname)
    formData.append("product_description",productdescription)
    formData.append("product_cost",productcost)
    formData.append("product_photo",productphoto)
    

    try {
      const response=await axios.post("http://mambastanley.alwaysdata.net/api/add_product",formData)
      setLoading("")
      setError("")
      setSuccess(response.data.Message)

      //reset the form
      setProductname("")
      setProductdescription("")      
      setProductcost("")
      setProductphoto("")
      setBusdestination("")

    } catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)
      
    }
  }

  return (
    <div className='row mt-4 justify-content-center'>
      <div className='col-md-6 card shadow p-4 text-success'>

        <h1>Upload product</h1>
        <h2 className='text-warning'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>

        <form action="" onSubmit={handlesubmit}>
        <input type="text" placeholder='Enter bus name' className='form-control' onChange={(e)=>setProductname(e.target.value)} required/><br />
        <textarea name="" id="" className='form-control ' placeholder='Describe your bus' onChange={(e)=>setProductdescription(e.target.value)}></textarea><br />
        <textarea name="" id="" className='form-control ' placeholder='Describe your destination' onChange={(e)=>setBusdestination(e.target.value)}></textarea><br />
        <input type="text" placeholder='Enter cost' className='form-control' onChange={(e)=>setProductcost(e.target.value)} required/><br />  
        <input type="file" className='form-control' required accept='image/*' onChange={(e)=>setProductphoto(e.target.files[0])}/><br />
        <input type="submit" value="Upload product" className='btn btn-outline-primary w-100'/>
        </form>
    </div>
  </div>
  )
}

export default Addproduct