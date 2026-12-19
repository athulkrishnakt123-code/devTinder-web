import axios from 'axios'
import React from 'react'
import BASE_URL from '../utils/constant'

const ProfileCard = () => {
  const handleSave = async() => {
    try{
        await axios.post(
            BASE_URL + "profile/edit",
            {},
            {withCredentials : true}
        )
    }catch(err){

    }
  }
  return (
    <div className="flex justify-center py-15">
        <div className="card card-border bg-base-300 w-96">
          <div className="card-body">
            <h2 className="card-title flex justify-center">Edit Profile</h2>
            <p>FirstName :</p>
            <input type="text" className="input my-1" />
            <p className="">LastName :</p>
            <input type="text"  className="input my-1"  />
            <p className="">Age :</p>
            <input type="text"  className="input my-1"  />
            <p className="">Gender :</p>
            <input type="text"  className="input my-1"  />
            <div className="flex justify-center">
              <button className="btn btn-primary "> Save </button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default ProfileCard