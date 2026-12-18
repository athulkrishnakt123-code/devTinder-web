import { Outlet, useNavigate } from "react-router-dom"
import NavBar from "./NavBar"
import Footer from "./Footer"
import axios from "axios"
import BASE_URL from "../utils/constant"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { addUser } from "../utils/userSlice";


const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const userData = useSelector((store) => {store.user})
  const fetchUser = async() => {
    try{

      if(userData) return
      const res = await axios.get(
        BASE_URL + "profile",
        { withCredentials : true }
      );
      dispatch(addUser(res?.data));

    }catch(err){
      if(err.status === 401){
        return navigate("/login")
      }
      else{
        return navigate("/error")
      }
    }
  }
  useEffect(() => {
    fetchUser()
  },[])
  return (
    <div>
        <NavBar/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Body