import React from 'react'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
function NotFound() {
        const router =useRouter()
useEffect (()=>{
setTimeout(()=>{
router.push("./")
},3000)
},[])
  return (

    <div>
      <h1>oops</h1>
      <p>Page not found</p>
      <p>Go back to <a href="/">Home</a></p>
    </div>
  )
}

export default NotFound
