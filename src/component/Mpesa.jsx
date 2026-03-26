import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  // unpackage the data
  const {product}=useLocation().state||{}
  const [Message,setMessage]=useState("")
  const [error,setError]=useState("")
  const [phone,setPhone]=useState("")

  const handlesubmit=async(e)=>{
    e.preventDefault()
    setMessage("Please wait as we process your request")
    const formData=new FormData()
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)

      const response=await axios.post("http://mambabenji.alwaysdata.net/api/mpesa_payment",formData)
      setMessage(response.data.Message)
  }

  
  const imgurl="http://mambabenji.alwaysdata.net/static/images/"
  return (
    <div className='row justify-content-center'>
      <h2 className='text-success mt-3'>Lipa na mpesa</h2>
      <h2>{Message}</h2>

      <div className="col-md-6 p-3">
        <div className='card shadow'>
          <img src={imgurl+product.product_photo} alt="" />
          <h5 className='text-primary'>{product.product_name}</h5>
          <p className='text-muted'>{product.product_description}</p>
          <b className='text-warning'>Ksh 140000000</b><br />
          <form action="" onSubmit={handlesubmit}>
          <input type="tel" placeholder='Enter phone (2547xxxxxxxx)' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br />
          <input type="submit" value='Make payment' className='btn btn-success w-100' /><br />
          </form>
        </div>
        </div>  
    </div>
  )
}

export default Mpesa