import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Nav() {
  return (
    <nav>
        <div>
<Image src='/public/logo.png' width={120} height={70} />
        </div>
        <Link href="/"> Home</Link>
         <Link href='about'>About</Link>
          <Link href='ninjas'>Ninja Life</Link>
    </nav>
  )
}
