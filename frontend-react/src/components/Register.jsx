import React ,{useState} from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
function Register() {
    const [username,setUsername] = useState('')
    const [email , setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState(false)
    const [loading, setLoading]= useState(false)
    const handleRegistration = async (e) => {
        e.preventDefault();
        setLoading(true)
        console.log("test jo");
        const userData = {username, email,password}
        console.log("userDAta==>"+JSON.stringify(userData));
        try {
            console.log('within try')
            const response = await axios.post('http://127.0.0.1:8000/api/v1/register/',userData)
            console.log('response.data===>',response.data);
            console.log('Registration successful');
            setErrors({})
            setSuccess(true)           
            
        } catch (error) {
            console.log('within catch');
            
            setErrors(error.response.data)
            console.error('Registration error:',error.response.data);
        }finally{
            console.log('within finally');
            
            setLoading(false)
        }
        
    }


  return (
    <>
    <div className='text-light container'>Register
    <div className="row justify-content-center">
        <div className="col-md-6 bg-light-dark  p-5 rounded">
            <h3 className="text-light text-center mb-4">Create an Account</h3>
            <form onSubmit={handleRegistration}>
            <div className='mb-3'>
            <input type="text" className='form-control ' placeholder='Enter username' value={username} onChange={(e)=> setUsername(e.target.value)} />
            <small> {errors.username &&<div className='text-danger'>{errors.username}</div>} </small>
            </div>
            <div className='mb-3'>
            <input type="email" className='form-control ' placeholder='Enter Email Address' value={email} onChange={(e) => setEmail(e.target.value)}/>
            <small> {errors.email &&<div className='text-danger'>{errors.email}</div>} </small>
            </div>
            <div className='mb-5'>
            <input type="password" className='form-control ' placeholder='Set Password' value={password} onChange={(e)=> setPassword(e.target.value)}    />
            <small> {errors.password&& <div className='text-danger'>{errors.password}</div>} </small>
            </div>
            <FontAwesomeIcon icon={faSpinner} spin />hai
            {success && <div className='alert alert-success'> Registration Successfull </div>}
             {loading ? ( 
                 <button type="submit" className='btn btn-info d-block mx-auto disabled '> <FontAwesomeIcon icon={faSpinner} spin />Please Wait...</button>
             ) : ( 
                <button type="submit" className='btn btn-info d-block mx-auto ' >Register</button> 
            ) }
           
            
            </form>
        </div>
       
    </div>
    </div>
    </>
  )
}

export default Register