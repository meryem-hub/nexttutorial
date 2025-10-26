import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
export default function index() {
  return (
    <>
    <Head>
  <title>
    Nin
  </title>
</Head>
    <div className='bg-black'>

      Home pages
     
     <p>This is the homePage of the Ninjas page</p>
<Link href='/ninjas'>
     See All ninja List.
     </Link>


    </div>
    </>
  )
}
