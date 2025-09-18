import React from 'react'

const StudentDashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Student Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Today's Attendance</h3>
          <p className="text-3xl font-bold text-green-600">Present</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Overall Attendance</h3>
          <p className="text-3xl font-bold text-blue-600">87%</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Upcoming Classes</h3>
          <p className="text-3xl font-bold text-purple-600">2</p>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard