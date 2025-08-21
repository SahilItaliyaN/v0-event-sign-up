export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Eventbrite!</h1>
        <p className="text-xl text-gray-600 mb-8">You're logged in as a Customer</p>
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md">
          <h2 className="text-2xl font-semibold mb-4">Find Amazing Events</h2>
          <p className="text-gray-600">Discover events happening near you and book your tickets!</p>
        </div>
      </div>
    </div>
  )
}
