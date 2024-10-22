import React from 'react'
import NavigationBar from '../admin/NavigationBar'
import Sidebar from '../admin/Sidebar'

const Admin = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <NavigationBar />
      <Sidebar />
      <main className="lg:ml-64 pt-16 p-4">
        {/* Your admin page content goes here */}
        <div className="max-w-7xl mx-auto mt-3">
          {/* Add your admin components here */}
        </div>
      </main>
    </div>
  )
}

export default Admin