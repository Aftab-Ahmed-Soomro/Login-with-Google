import React from 'react'
import { NavLink } from 'react-router-dom'

const Error = () => {
  return (
    <>
      <div style={{textAlign : "center"}}>
        <h1>Error</h1>
        <NavLink to="/"><button style={{cursor: "pointer"}}>Back To Home</button></NavLink>
      </div>
    </>
  )
}

export default Error
