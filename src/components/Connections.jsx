import axios from 'axios'
import React, { useEffect } from 'react'
import BASE_URL from '../utils/constant'
import { useDispatch, useSelector } from 'react-redux'
import { addConnections } from '../utils/connectionSlice'

const Connections = () => {

    const dispatch = useDispatch()
    const connections = useSelector( store => store.connections )
    const fetchConnections = async() => {
        try{
            if(connections) return 
            const res = await axios.get(
                BASE_URL + "user/connections",
                { withCredentials : true }
            )
            dispatch(addConnections(res?.data?.data))
        }
        catch(err){
            console.error(err.message)
        }    
    }
    useEffect(() => {
        fetchConnections()
    },[])

    if(!connections) return 
    if(connections.length === 0) return <p>No Connections Found</p>

  return (
    <div>
        <p className = "text-2xl my-4 flex justify-center" >Connections</p>
        {connections && connections.map((connections) => {
            const { _id, firstName, lastName, photoUrl, about, age, gender } = connections
            return (
                <div key = {_id} className="flex  m-4 p-4 rounded-lg bg-base-300 w-1/2 mx-auto">
                    <div>
                        <img src = {photoUrl} className='w-20 h-20 mx-3 my-3 object-cover rounded-full'/>
                    </div>
                    <div className='m-3'>
                        <p className='font-bold'> {firstName + " " + lastName} </p>
                        <p className=''> {age && gender && age + " " + gender} </p>
                        <p className=''> {about} </p>
                    </div>
                    
                </div>
            )
        })}
    </div>
  )
}

export default Connections