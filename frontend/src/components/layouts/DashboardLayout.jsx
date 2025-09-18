import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  Home, Users, Calendar, UserCheck, FileText, 
  Clock, BarChart3, MessageSquare, User, Menu, X, LogOut 
} from 'lucide-react'

const iconComponents = {
  Home, Users, Calendar, UserCheck, FileText, 
  Clock, BarChart3, MessageSquare, User
}

const DashboardLayout = ({ children, role = 'student' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = {
    student: [
      { name: 'Dashboard', path: '/student', icon: 'Home' },
      { name: 'Attendance', path: '/student/attendance', icon: 'Calendar' },
      { name: 'Timetable', path: '/student/timetable', icon: 'Clock' },
      { name: 'Leave Request', path: '/student/leave', icon: 'FileText' },
      { name: 'Notifications', path: '/student/notifications', icon: 'MessageSquare' },
      { name: 'Complaints', path: '/student/complaints', icon: 'User' },
    ],
    staff: [
      { name: 'Dashboard', path: '/staff', icon: 'Home' },
      { name: 'Mark Attendance', path: '/staff/attendance', icon: 'Calendar' },
      { name: 'Class List', path: '/staff/classes', icon: 'Users' },
      { name: 'Absentee Alerts', path: '/staff/alerts', icon: 'UserCheck' },
      { name: 'Substitute Requests', path: '/staff/substitute', icon: 'FileText' },
    ],
    hod: [
      { name: 'Dashboard', path: '/hod', icon: 'Home' },
      { name: 'Department Overview', path: '/hod/overview', icon: 'BarChart3' },
      { name: 'Staff Allocation', path: '/hod/allocation', icon: 'Users' },
      { name: 'Class Reports', path: '/hod/reports', icon: 'FileText' },
      { name: 'Complaint Handling', path: '/hod/complaints', icon: 'User' },
    ],
    admin: [
      { name: 'Dashboard', path: '/admin', icon: 'Home' },
      { name: 'Global Stats', path: '/admin/stats', icon: 'BarChart3' },
      { name: 'User Management', path: '/admin/users', icon: 'Users' },
      { name: 'System Settings', path: '/admin/settings', icon: 'Clock' },
      { name: 'Reports', path: '/admin/reports', icon: 'FileText' },
      { name: 'Complaint Management', path: '/admin/complaints', icon: 'User' },
    ]
  }

  const handleLogout = () => {
    // Logout logic will be implemented later
    console.log('Logout clicked')
    navigate('/login')
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-40 md:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
        <div className="relative flex flex-col w-64 bg-white h-full">
          <div className="flex items-center justify-between h-16 px-4 bg-blue-600 text-white">
            <span className="text-lg font-semibold">{role.charAt(0).toUpperCase() + role.slice(1)} Portal</span>
            <button onClick={() => setSidebarOpen(false)} className="text-white">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navItems[role].map((item) => {
              const IconComponent = iconComponents[item.icon]
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <IconComponent className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-1 min-h-0 bg-white border-r">
          <div className="flex items-center h-16 px-4 bg-blue-600 text-white">
            <span className="text-lg font-semibold">{role.charAt(0).toUpperCase() + role.slice(1)} Portal</span>
          </div>
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navItems[role].map((item) => {
              const IconComponent = iconComponents[item.icon]
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <IconComponent className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
          <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
            <button
              onClick={handleLogout}
              className="flex-shrink-0 w-full group flex items-center p-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
            >
              <LogOut className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between h-16 px-4">
            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex-1 px-4">
              <h1 className="text-xl font-semibold text-gray-900">
                {navItems[role].find(item => item.path === location.pathname)?.name || 'Dashboard'}
              </h1>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
                {role.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6 bg-gray-100">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout