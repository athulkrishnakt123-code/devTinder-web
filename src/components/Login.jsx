import axios from "axios";
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import BASE_URL from "../utils/constant";
import { useNavigate } from "react-router-dom";

const Login = () => {
  
  const navigate = useNavigate();
  const user = useSelector(store => store.user)
  const [ email, setEmail ] = useState("");
  const [ password, setPassword ] = useState("");
  const [ error, setError ] = useState("")
  const [ firstName, setFirstName ] = useState("")
  const [ lastName, setLastName ] = useState("")
  const [ age, setAge ] = useState("")
  const [ isloginForm, setIsLoginForm ] = useState(true);

  const dispatch = useDispatch();

  const handleLogin = async () => {
    try{
      const res = await axios.post( BASE_URL + "login",
        {
          email,
          password
        },
        { withCredentials : true }
      )
      
      dispatch(addUser(res?.data));
      return navigate("/feed");

    }catch(err){
      if(err.status === 404) setError("Invalid Credentials")
    }
  }
  const handleSignUp = async() => {
    
    try{
      const res = await axios.post(
        BASE_URL + "signup",
        { firstName, lastName, age, email, password },
        { withCredentials : true }
      )
      dispatch(addUser(res?.data?.data))
      navigate("/profile  ")
    }catch(err){
      if(err.status === 404) setError(err?.response?.data)
    }
  }
  if(user) return navigate("/feed")
  return (
    <div className="flex justify-center py-15">
        <div className="card card-border bg-base-300 w-96">
          <div className="card-body">
            <h2 className="card-title flex justify-center">{isloginForm ? "Login" : "SignUp" }</h2>
          {
            !isloginForm &&
            (<>
            <p>FirstName :</p>
            <input type="text" value={firstName} className="input my-2" onChange={ (e) => setFirstName(e.target.value) }/>
            <p>LastName :</p>
            <input type="text" value={lastName} className="input my-2" onChange={ (e) => setLastName(e.target.value) }/>
            <p>Age :</p>
            <input type="text" value={age} className="input my-2" onChange={ (e) => setAge(e.target.value) }/>
            </>)
          }
            <p>Email :</p>
            <input type="text" value={email} className="input my-2" onChange={ (e) => setEmail(e.target.value) }/>
            <p className="">Password :</p>
            <input type="text" value={password} className="input my-1" onChange={ (e) => setPassword(e.target.value) } />
            <p className = "text-red-600">{ error }</p>
            <div className="flex justify-center">
              <button className="btn btn-primary " onClick={ isloginForm ? handleLogin : handleSignUp } > { isloginForm ? 'Login' : 'signUp' } </button>
            </div>
            <p className = "m-auto text-white cursor-pointer" onClick = {() => setIsLoginForm(!isloginForm) }> { isloginForm ? "New User? SignUp here" : "Existing User? Login here" } </p>
          </div>
        </div>
    </div>

  )
}

export default Login