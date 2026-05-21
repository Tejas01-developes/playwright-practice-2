import { useState } from 'react'
import {useNavigate} from 'react-router-dom'



const Login = () => {
const[field,setfield]=useState({name:"",password:"",gender:"",hobby:[]})



const fieldvalue=(e)=>{
  const{name,value,type,checked}=e.target
  if(type === "checkbox"){
setfield((prev)=>{
  const updatehobby=checked
  ?[...prev[name],value]
  :prev[name].filter((item)=>item !== value)
  return {...prev,[name]: updatehobby}
})
  }else{
  setfield({
...field,[name]:value
})
}
}
 const handlelogin=()=>{
console.log(field)
}

  return (
    <div>
      <input type="text" placeholder='name' name='name' value={field.name} onChange={fieldvalue} />
      <input type="password" placeholder='password' name='password' value={field.password} onChange={fieldvalue} />

<input type="radio" name='gender' value="Male" checked={field.gender == "Male"} onChange={fieldvalue}/>
<label htmlFor="gender">Male</label>



<input type="radio" name='gender' value="Female" checked={field.gender == "Female"} onChange={fieldvalue}/>
<label htmlFor="gender">Female</label>


<input type="radio" name='gender' value="6" checked={field.gender == "Other"} onChange={fieldvalue}/>
<label htmlFor="gender">Others</label><br />



<input type="checkbox" name='hobby' value="Gym" checked={field.hobby.includes("Gym")} onChange={fieldvalue}/>
<label htmlFor="hobby">Gym</label>



<input type="checkbox" name='hobby' value="Swimming" checked={field.hobby.includes("Swimming")} onChange={fieldvalue}/>
<label htmlFor="hobby">Swimming</label>


<input type="checkbox" name='hobby' value="Cricket" checked={field.hobby.includes("Cricket")} onChange={fieldvalue}/>
<label htmlFor="hobby">Cricket</label>
<br />

      <button onClick={handlelogin}>Login</button>
    </div>
  )
}

export default Login