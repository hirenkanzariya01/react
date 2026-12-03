import React from 'react'
import { useState } from 'react'
import { addUser } from './UserReducer'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Create() {

  const [name, setname] = useState('')
  const [email, setEmail] = useState('')
  const dispatch = useDispatch()
  const users = useSelector(state => state.user)
  const navigate = useNavigate()

  const handlesubmit = (e) => {
    e.preventDefault()
    dispatch(addUser({ id: users[users.length - 1].id + 1, name: name, email: email }))
    navigate('/')
  }

  return (
    <div className="container mt-4">
      <h3>Add New User</h3>
      <form onSubmit={handlesubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" name="name" className="form-control" placeholder="Enter name" onChange={(e) => { setname(e.target.value) }} />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" name="email" className="form-control" placeholder="Enter email" onChange={(e) => { setEmail(e.target.value) }} />
        </div>

        <button type="submit" className="btn btn-success">Submit</button>
      </form>
    </div>
  )
}

export default Create