import axios from 'axios'
import React, { useEffect } from 'react'
import BASE_URL from '../utils/constant'
import { useDispatch, useSelector } from 'react-redux'
import { addRequest, removeRequest } from '../utils/requestSlice'

const Requests = () => {

    const requests = useSelector( store => store.request )
    const dispatch = useDispatch()

    const fetchRequests = async() => {
        try{
            const res = await axios.get(
                BASE_URL + "user/requests/received",
                { withCredentials : true }
            )
            dispatch(addRequest(res?.data?.data))
        }
        catch(err) {
            console.error(err)
        }
    }
    const reviewRequest = async( status, _id ) => {
        try{
            await axios.post(
                BASE_URL + "request/review/" + status + "/" + _id,
                {},
                { withCredentials : true }
            )
            dispatch(removeRequest(_id))
        }catch(err){
            console.error(err.message)
        }
        
    }
    useEffect(() => {
        fetchRequests()
    },[])

  return (
    <div>
        <p className = "text-2xl my-4 flex justify-center" >Connections Requests</p>
        {
            requests && requests?.map((request) => {
                const {_id, firstName, lastName, photoUrl, about, skills, gender, age } = request?.fromUserId
                return(
                    <div key = {_id} className="flex justify-between m-4 p-4 rounded-lg bg-base-300 w-1/2 mx-auto">
                        <div>
                             <img src = {photoUrl} className='w-20 h-20 mx-3 my-3 object-cover rounded-full'/>
                        </div>
                        <div className='m-3'>
                            <p className='font-bold'> {firstName + " " + lastName} </p>
                            <p className=''> {age && gender && age + " " + gender} </p>
                            <p className=''> {about} </p>
                        </div>
                        <div>
                            <button className="btn btn-secondary mx-2 w-25 my-7" onClick = {() => reviewRequest("accepted",request._id)}> Accept </button>
                            <button className="btn btn-primary mx-2 w-25 my-7"  onClick = {() => reviewRequest("rejected",request._id)}> Reject </button>
                        </div>
                    </div>
                )

            })   
        }
    </div>
  )
}

export default Requests