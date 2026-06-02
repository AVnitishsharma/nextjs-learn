import Link from 'next/link'
import React from 'react'

const AuthNav = () => {
  return (
    <div className='flex gap-4 p-2 border-b'>
      <Link href={"/auth/login"}>login</Link>
      <Link href={"/auth/register"}>register</Link>
    </div>
  )
}

export default AuthNav