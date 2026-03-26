import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {
  const navigate=useNavigate()

  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")

  // function to handle the get product process
  const getProduct=async()=>{
    setLoading("Please wait we are retrieving products...")

    try {
      const response=await axios.get("http://mambastanley.alwaysdata.net/api/get_product")
      setLoading("")
      setProducts(response.data)
      setError("")
      
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
  }

  useEffect(()=>{
    getProduct()
  },[])

const imgurl="http://mambastanley.alwaysdata.net/static/images/"
  return (
    <div className='row'>
      <h2>Available buses</h2> 

      <h2 className="text-warning">{loading}</h2>
      <h2 className="text-danger">{error}</h2>

       {products.map((product)=>(


      <div className="col-md-3 justify-content-center" height='350px' width='100%' >
        <div className="card mb-4 shadow">
          <img src={imgurl+product.product_photo} alt="" style={{objectFit:"contain"}} width='100%' height='350px'/>

          <div className="card-body">
            <h5>{product.product_name}</h5>
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b><br />
            <button className='btn btn-outline-info w-100' onClick={()=>navigate("/mpesa",{state:{product}})}>Book now!</button>
          </div>
        </div>
      </div>
    ))}  
    <footer>
      <section className='row p-5 text-white bg-dark'>
        <div className='col-md-4'>
          <h1 className='text-danger'>Location</h1>
          <p>We are located in every station across the country such as;</p>
          <p>Nairobi</p>
          <p>Mombasa</p>
          <p>Kisumu</p>
          <p>Nakuru</p>
          <p>Mandera</p>
          <p>Eldoret</p>

        </div>

        <div className='col-md-4'>
          <h1 className='text-danger'>About us</h1>
          <p>We are the best couch hires across the country with several awards  for the most hired couches. </p>
          <a href="https://x.com"></a><img src="images" alt="" />
       </div>

        <div className='col-md-4'>
          <h1 className='text-danger'>Contact us</h1>
          <p>You can contact us on our tel numbers</p>
          <p>+254119049934  or  +2547123456789</p>
          <p></p>
        </div>

        

      </section>
    </footer>






















    </div>
  )
}

export default Getproduct
