import React from 'react'
import Button from './Button'
import Header from './Header'
import Footer from './Footer'

const Main = () => {
  return (
    // <div className='text-light'>Main</div>
<>
   {/* <Header /> */}
    {/* <div className='container text-light'> */}
    <div className='container'>
        <div className='p-5 text-center bg-light-dark'> 
            <h1 className='text-light'  >Stock Prediction porta1 </h1> 
            <p className='text-light lead'>This stock prediction application utilizes</p>
            {/* <a className='btn btn-warning' href="">Login</a> */}
            <Button text="Login" url="/login" class="btn-outline-warning"/>
            {/*btn-info btn-danger btn-outline-warning  */}
        </div>
    </div>
  {/* <Footer /> */}
</>

  )
}

export default Main