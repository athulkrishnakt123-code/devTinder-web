import React from 'react'

const UserCard = ({ user }) => {
  const { firstName, lastName, age, photoUrl, gender, skills, about } = user;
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
            <button className="btn btn-secondary">Ignore</button>
            <button className="btn btn-primary">Interested</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserCard