import React from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from './Pages/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Books from './pages/Books.jsx'
import Members from './pages/Members.jsx'
import Issues from './pages/Issues.jsx'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/books" element={<Books/>}/>
        <Route path="/members" element={<Members/>}/>
        <Route path="/issues" element={<Issues/>}/>
      </Routes>
    </Router>
  )
}

export default App
