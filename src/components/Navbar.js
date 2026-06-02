import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className="flex gap-4 p-8 border-b">
      <Link href="/main">Home</Link>
      <Link href="/main/about">About</Link>
      <Link href="/main/contact">Contact</Link>
    </div>
  )
}

export default Navbar