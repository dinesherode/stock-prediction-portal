import React from 'react'

const Button = (props) => {
  return (
    <>
    {/* <a className='btn btn-outline-info' href="">{props.text}</a> */}
    <a className={`btn ${props.class}`} href="#">{props.text}</a>
    </>
  )
}

export default Button