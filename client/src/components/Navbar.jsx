import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-900 flex justify-between items-center px-4 py-4 text-white">
      <div className="flex items-center space-x-4 mx-10">
        <button 
          onClick={() => navigate(-1)} 
          className="bg-orange-600 px-4 py-2 cursor-pointer rounded-md hover:bg-orange-800"
        >
          Back
        </button>
        <h1 className="text-3xl font-extrabold mx-2.5">Fox Solutions Library</h1>
      </div>
      <div className="space-x-10 mx-10">
        <Link to="/" className="bg-orange-600 text-lg cursor-pointer rounded-md px-2 py-2 hover:bg-orange-800">Home</Link>
        <Link to="/books" className="bg-orange-600 text-lg cursor-pointer rounded-md px-2 py-2 hover:bg-orange-800">Books</Link>
        <Link to="/members" className="bg-orange-600 text-lg cursor-pointer rounded-md px-2 py-2 hover:bg-orange-800">Members</Link>
        <Link to="/issues" className="bg-orange-600 text-lg cursor-pointer rounded-md px-2 py-2 hover:bg-orange-800">Issue Records</Link>
      </div>
    </nav>
  );
};

export default Navbar;
