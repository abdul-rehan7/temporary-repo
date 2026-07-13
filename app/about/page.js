
import React from 'react'

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-green-700">About Us</h1>
          <p className="mt-3 text-gray-600">Welcome to our website. We are dedicated to providing exceptional services and solutions to our clients.</p>
        </header>
 
        <section className="mission mb-6 p-6 bg-green-50 rounded-lg border border-green-100">
          <h2 className="text-2xl font-semibold text-green-800">Our Mission</h2>
          <p className="mt-2 text-gray-700">Our mission is to deliver innovative and high-quality products that exceed customer expectations.</p>
        </section>

        <section className="values mb-6 p-6 bg-white rounded-lg border">
          <h2 className="text-2xl font-semibold text-gray-800">Our Values</h2>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <li className="flex items-center space-x-3">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-700 font-semibold">✓</span>
              <span className="text-gray-700">Integrity</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-700 font-semibold">✓</span>
              <span className="text-gray-700">Excellence</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-700 font-semibold">✓</span>
              <span className="text-gray-700">Customer Focus</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-700 font-semibold">✓</span>
              <span className="text-gray-700">Innovation</span>
            </li>
          </ul>
        </section>

        <section className="team p-6 bg-gradient-to-r from-green-50 to-white rounded-lg border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-800">Our Team</h2>
          <p className="mt-2 text-gray-700">We have a talented team of professionals committed to your success.</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3 bg-white rounded-md shadow-sm text-center">
              <div className="h-12 w-12 bg-green-100 rounded-full mx-auto mb-2 flex items-center justify-center text-green-700 font-bold">A</div>
              <p className="font-medium">Alice</p>
              <p className="text-sm text-gray-500">CEO</p>
            </div>
            <div className="p-3 bg-white rounded-md shadow-sm text-center">
              <div className="h-12 w-12 bg-green-100 rounded-full mx-auto mb-2 flex items-center justify-center text-green-700 font-bold">B</div>
              <p className="font-medium">Bob</p>
              <p className="text-sm text-gray-500">CTO</p>
            </div>
            <div className="p-3 bg-white rounded-md shadow-sm text-center">
              <div className="h-12 w-12 bg-green-100 rounded-full mx-auto mb-2 flex items-center justify-center text-green-700 font-bold">C</div>
              <p className="font-medium">Cara</p>
              <p className="text-sm text-gray-500">Lead Designer</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
