import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux';
import { updateUser } from './UserReducer';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Update() {
  const params = useParams()
  const id = params.id;
  const users = useSelector(state => state.user)
  const existingUser = users.find(f => f.id == id)
  const { name, email } = existingUser
  const [uname, setname] = useState(name)
  const [uemail, setEmail] = useState(email)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleupdate = (e) => {
    e.preventDefault()
    dispatch(updateUser({ id: id, email: uemail, name: uname }))
    navigate('/')
  }

  return (
    <div className="container mt-4">
      <h3>Update User</h3>
      <form onSubmit={handleupdate}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" name="name" className="form-control" placeholder="Enter name" value={uname} onChange={e => setname(e.target.value)} />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" name="email" className="form-control" placeholder="Enter email" value={uemail} onChange={e => setEmail(e.target.value)} />
        </div>

        <button type="submit" className="btn btn-success">Update</button>
      </form>
    </div>
  )
}

export default Update
