import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const Detail = ({ label, value }) => (
  <div className="flex justify-between border-b pb-1 text-gray-700">
    <span className="font-medium">{label}:</span>
    <span>{value}</span>
  </div>
);
const SubscriptionStatus = () => {
    const [error, seterror] = useState(false)
const [loading, setloading] = useState(false)
const [status, setstatus] = useState([])
const navigate = useNavigate()
    useEffect(() => {
     ;(async()=>{
       try {
         setloading(true)
         seterror(false)
         const res =  await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/subscription/status`,{withCredentials:true})
         console.log(res.data)
         setstatus(res.data)
         setloading(false)
       } catch (error) {
        seterror(true)
       }
    }
    )()
    }, [])
 
    const handelCancelSubscription=async()=>{
try {
    const res= await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/subscription/cancel-subscription`,{},
        {
        withCredentials:true
    }) 
        if(res.status===200){
            toast.success(res.data.message,{position:"top-right"})
    navigate("/dashboard/text-to-script")
        }
} catch (error) {
    console.log(error)
}
}
    if(error){
      return(
        <div className='flex w-full h-screen justify-center items-center '>
        <h1 className='text-4xl font-bold'>Someting went wrong 😢 </h1>
    </div>
    )
   
    }
    if(loading){
        return(
            <div className='flex w-full h-screen justify-center items-center '>
            <h1 className='text-4xl font-bold'>Loading</h1>
        </div>
        )
       
    }
  return (
    <>
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900 p-4">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-5">
    <div className="text-center">
      <h2 className="text-3xl font-bold text-gray-800">📋 Subscription Details</h2>
      <p className="text-sm text-gray-500 mt-1">Check your current plan and usage</p>
    </div>

    <div className="space-y-3">
      <Detail label="Status" value={status.subscriptionStatus} />
      <Detail label="Plan" value={status.subscriptionPlan || "None"} />
          <Detail
        label="Image Generation Used"
        value={`${status.imageGenerationCount} / ${status.imageGenerationLimit}`}
      />
      <Detail
        label="Video Generation Used"
        value={`${status.videoGenerationCount} / ${status.videoGenerationLimit}`}
      />
      {status.facelessGenerationLimit > 0 && (
        <Detail
          label="Faceless Video Used"
          value={`${status.facelessGenerationCount} / ${status.facelessGenerationLimit}`}
        />
      )}
      {status.scriptGenerationLimit > 0 && (
        <Detail
          label="Script Generation Used"
          value={`${status.scriptGenerationCount} / ${status.scriptGenerationLimit}`}
        />
      )}
   {status.monthlyResetDate && (
  <Detail
    label="Reset Credentials"
    value={new Date(status.monthlyResetDate).toLocaleDateString()}
  />
)}
      {status.cancelAt && (
        <Detail
          label="Subscription Ends"
          value={new Date(status.cancelAt * 1000).toLocaleDateString()}
        />
      )}
    </div>

    <button
      onClick={handelCancelSubscription}
      className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition duration-200"
    >
      Cancel Subscription
    </button>
    <Link to={"/dashboard/text-to-script"} className='flex justify-center w-full mt-2 bg-purple-600 hover:bg-purple-300 text-white py-2 rounded-lg font-semibold transition duration-200'>Home</Link>
  </div>
</div>

    </>
  )
}

export default SubscriptionStatus