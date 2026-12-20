import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BASE_URL from '../utils/constant'
import UserCard from "./UserCard"
import { useDispatch } from 'react-redux'
import { addUser } from "../utils/userSlice";
const ProfileCard = ({user}) => {

  const [firstName, setFirstName] = useState(user.firstName)
  const [lastName, setLastName] = useState(user.lastName)
  const [age, setAge] = useState(user.age)
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl)
  const [skills, setSkills] = useState(user.skills)
  const [about, setAbout] = useState(user.about)
  const [gender, setGender] = useState(user.gender)
  const [showtoast, setShowtoast] = useState(false)
  const dispatch = useDispatch()
  const [error, setError] = useState("")
  

  const handleSave = async() => {
    setError("")
    try{
        const res = await axios.patch(
            BASE_URL + "profile/edit",
            {
                firstName,
                lastName,
                age,
                photoUrl,
                gender,
                skills,
                about
            },
            {withCredentials : true}
        )
        dispatch(addUser(res?.data?.data))
        setShowtoast(true)
        setTimeout(() => {
            setShowtoast(false);
        },3000) 
    }catch(err){
        setError(err.message)
        console.error(err)
    }
  }
  return (
    <div className='flex justify-center'>
        <div className="flex justify-center my-7 mx-5">
            <div className="card card-border bg-base-300 w-96">
            <div className="card-body">
                <h2 className="card-title flex justify-center">Edit Profile</h2>
                <p>FirstName :</p>
                <input type="text" value = {firstName} className="input my-1" onChange={(e) => setFirstName(e.target.value)} />
                <p>LastName :</p>
                <input type="text" value = {lastName} className="input my-1" onChange = {(e) => setLastName(e.target.value)} />
                <p>Age :</p>
                <input type="text" value = {age} className="input my-1" onChange = {(e) => setAge(e.target.value) } />
                <p>PhotoURL :</p>
                <input type="text" value = {photoUrl} className="input my-1" onChange = {(e) => setPhotoUrl(e.target.value) } />
                <p>Gender :</p>
                <input type="text" value = {gender} className="input my-1" onChange = {(e) => setGender(e.target.value) }  />
                {/*<select className="select" value = {gender} onChange={e => setGender(e.target.value)}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>*/}
                <p>Skills :</p>
                <input type="text" value = {skills} className="input my-1" onChange = {(e) => setSkills(e.target.value) }  />
                <p>About :</p>
                <fieldset className="fieldset">
                    <textarea value = {about} className="textarea h-24" placeholder="About..." onChange = {(e) => setAbout(e.target.value) }></textarea>
                </fieldset>
                <p className='text-red-600'>{error}</p>
                <div className="flex justify-center">
                <button className="btn btn-primary" onClick = {handleSave} > Save </button>
                </div>
            </div>
            </div>
        </div>
        <UserCard user = { { firstName, lastName, age, photoUrl, about, skills, gender } }/>





        {showtoast && (<div className="toast toast-top toast-center">
            <div className="alert alert-success">
                <span>Profile saved successfully.</span>
            </div>
        </div>)
        }
    </div>
  )
}

export default ProfileCard