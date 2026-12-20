import axios from "axios";
import UserCard from "./UserCard";
import BASE_URL from "../utils/constant"
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";

const Feed = () => {
  
  const feed = useSelector(store => store.feed)
  const dispatch = useDispatch()
  const fetchFeed = async() => {
    try{
      if(feed) return
      const res = await axios.get(
        BASE_URL + "user/feed",
        { withCredentials : true }
      )
      console.log(res?.data?.data)
      dispatch(addFeed(res?.data?.data))
      
    }catch(err){
      console.error(err);
    }
  }

  useEffect(() => {
    fetchFeed()
  },[]);

  return (
    
    feed && 
    <div>
      <UserCard user = { feed[0] } />
    </div>
  )
}

export default Feed;