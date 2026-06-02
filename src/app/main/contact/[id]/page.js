import React from 'react'

const page = async ({params}) => {
  
  let {id} = await params

  return (
    <div>this is a dynamic page, id: {id}</div>
  )
}

export default page