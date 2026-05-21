
import {useNavigate} from 'react-router-dom'
const Register = () => {
    const nav=useNavigate()
    const navigate=()=>{
    nav("/")
    }
    
  return (
    <div>
      <button onClick={navigate}>Register</button>
    </div>
  )
}

export default Register
