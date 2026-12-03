import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteUser } from "./UserReducer";

function Home() {
  const user = useSelector(state => state.user);
  console.log("user data -----", user)
  const dispatch = useDispatch()
  const handelDelete =  (id) => {
    dispatch(deleteUser({id:id}))
  }

  return (
    <div className="container mt-5">
      <h2>Redux CRUD Application</h2>
      <Link to="/create" className="btn btn-success">
        Add User +
      </Link>

      <h4>User List</h4>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {
            user.map((user, index) => (
              <tr key={index}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <Link to={`/edit/${user.id}`} className="btn btn-primary btn-sm" >Edit</Link>
                  <button onClick={()=>handelDelete(user.id)} className="btn btn-danger btn-sm ms-2">delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

export default Home;
