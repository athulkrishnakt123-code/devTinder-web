import axios from "axios";
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import BASE_URL from "../utils/constant";
import { useNavigate } from "react-router-dom";

const Login = () => {
  
  const navigate = useNavigate();
  const [ email, setEmail ] = useState("athul@gmail.com");
  const [ password, setPassword ] = useState("Athul@123");
  const [ error, setError ] = useState("")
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
  
  return (
    <div className="flex justify-center py-15">
        <div className="card card-border bg-base-300 w-96">
          <div className="card-body">
            <h2 className="card-title flex justify-center">Login</h2>
            <p>Email :</p>
            <input type="text" value={email} className="input my-2" onChange={ (e) => setEmail(e.target.value) }/>
            <p className="">Password :</p>
            <input type="text" value={password} className="input my-1" onChange={ (e) => setPassword(e.target.value) } />
            <p className = "text-red-600">{ error }</p>
            <div className="flex justify-center">
              <button className="btn btn-primary " onClick={ handleLogin } > Login </button>
            </div>
          </div>
        </div>
    </div>

  )
}

export default Login