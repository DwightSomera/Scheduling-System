import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const user = localStorage.getItem('user')

  // If not logged in, redirect to login page
  if (!user) {
    return <Navigate to="/login" />
  }

  return children
}

export default ProtectedRoute