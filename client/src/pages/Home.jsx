import { React, useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/library/${5121}`);
      setData(response.data);
      console.log(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-blue-200 font-sans p-6">
      <div className="flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-900 text-center relative top-3">Current Library Status</h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-4 border-blue-500"></div>
          <span className="ml-3 text-lg text-blue-900">Loading...</span>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto mt-8 space-y-8">
          <div className="grid grid-cols-1 gap-6">
            <div className="text-center bg-orange-200 rounded-lg shadow-xl p-7">
              <h3 className="text-3xl md:text-4xl font-bold mb-2 text-blue-900">All Books</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.totalBooks || 0}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <div className="bg-orange-200 rounded-lg shadow-xl text-center p-7">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-orange-900">Issued Books</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.issuedBooks || 0}</p>
            </div>
            <div className="bg-green-200 rounded-lg shadow-xl p-7 text-center">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-green-900">Received Books</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.recievedBooks || 0}</p>
            </div>
            <div className="bg-red-200 rounded-lg shadow-xl p-7 text-center">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-red-900">Over Due</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.overDue || 0}</p>
            </div>
            <div className="bg-yellow-200 rounded-lg shadow-xl p-7 text-center">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-yellow-900">Lost</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.lost || 0}</p>
            </div>
            <div className="bg-purple-200 rounded-lg shadow-xl p-7 text-center">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-purple-900">Lost Cleared</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.lostCleared || 0}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-pink-200 rounded-lg shadow-xl p-7 text-center">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-pink-900">Members</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.members || 0}</p>
            </div>
            <div className="bg-teal-200 rounded-lg shadow-xl p-7 text-center">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-teal-900">Pending Payments</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.pendigPayments || 0}</p>
            </div>
            <div className="bg-indigo-200 rounded-lg shadow-xl p-7 text-center">
              <h3 className="text-lg md:text-xl font-bold mb-2 text-indigo-900">Cleared Payments</h3>
              <p className="text-gray-600 text-3xl md:text-4xl">{data.clearedPayments || 0}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App;
