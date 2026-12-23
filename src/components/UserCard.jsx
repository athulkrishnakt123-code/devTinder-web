import axios from "axios";
import BASE_URL from "../utils/constant"
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {

  const dispatch = useDispatch()

  const { _id, firstName, lastName, age, photoUrl, gender, skills, about } = user;

  const handleFeed = async(status,_id) => {
    try{
      await axios.post(
        BASE_URL + "request/send/" + status + "/" + _id,
        {},
        { withCredentials : true }
      )
      dispatch(removeUserFromFeed(_id))

    }catch(err){
      console.log(err.message)
    }
  }
  return (
    
    <div className="flex justify-center my-10">
      <div className="card bg-base-300 w-87 shadow-sm">
        <figure>
          <img
            src= {photoUrl} />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{firstName + " " + lastName}</h2>
          <p>{age}</p>
          <p>{gender}</p>
          <p>{skills}</p>
          <p>{about}</p>
          <div className="card-actions flex justify-center">
            <button className="btn btn-secondary" onClick = {() => handleFeed("ignored", _id)} > Ignore </button>
            <button className="btn btn-primary" onClick = {() => handleFeed("interested", _id)} > Interested </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserCard