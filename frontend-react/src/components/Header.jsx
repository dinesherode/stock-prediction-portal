import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Button from './Button'
import { AuthContext } from '../AuthProvider';


const Header = () => {
 

    const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
    const navigate = useNavigate();
    const handleLogout = ()=>{
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        setIsLoggedIn(false)
        console.log("Logged out");
        navigate('/login')
        
    }
    return (
        // <div className='text-light'>Header</div>
        <>
            <nav className='navbar container pt-3 pb-3  align-items-start'>
                {/* <nav className=''> */}
                {/* <a className='navbar-brand text-light' href=''>Stock Prediction Portal</a> */}
                <Link className='navbar-brand text-light' to='/'>Stock Prediction Portal</Link>

                <div>
                    {/* <a className='btn btn-outline-info' href="">Login</a> */}
                    {isLoggedIn ? (
                        <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
                        //<button className='btn btn-danger'>Logout</button>


                    ) : (
                        <>
                            <Button text='Login' url="/login" class="btn-outline-info" />
                            &nbsp;
                            {/* <a className='btn btn-info' href="">Register</a> */}
                            <Button text='Register' url="/register" class='btn-info' />

                        </>

                    )}

                </div>
            </nav>


        </>
    )
}

export default Header