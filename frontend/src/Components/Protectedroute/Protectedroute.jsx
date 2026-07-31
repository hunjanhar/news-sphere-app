import React, { useContext } from 'react'
import { UserContext } from '../UserContext/UserContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ element }) => {
  const { user } = useContext(UserContext)
  if (user === null) {
    return <Navigate to="/" />
  }
  return element
}

export default ProtectedRoute
