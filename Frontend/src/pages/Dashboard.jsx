import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = async () => {
    await axios.post('/api/auth/logout', {}, { withCredentials: true })
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome, {user.username}!
            </h1>
            <p className="text-gray-500 text-sm mt-1 capitalize">
              Role: {user.role}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
          >
            Logout
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700">Staff Management</h2>
            <p className="text-gray-400 text-sm mt-1">Manage employee records</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700">Scheduling</h2>
            <p className="text-gray-400 text-sm mt-1">Assign shifts & calendar</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700">Attendance</h2>
            <p className="text-gray-400 text-sm mt-1">Time-in, time-out & reports</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold text-gray-700">Reports</h2>
            <p className="text-gray-400 text-sm mt-1">View attendance reports</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard