import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increaseByAmount, increment } from './redux/features/counterSlice';
import { fetchPhotos, fetchVideos } from './api/mediaApi';
import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CollectionPages from './pages/CollectionPages';
import Navbar from './components/Navbar';
import { ToastContainer, toast , Bounce } from 'react-toastify';


const App = () => {
  return (
    <div className=' min-h-screen bg-black text-white'>
      <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/collection' element={<CollectionPages/>} />
        </Routes>

        <ToastContainer
        />

    </div>
  )
}

export default App