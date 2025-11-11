import React from 'react'
import StartingLayout from './pages/starting page/StartingLayout'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/login page/Login'
import Main from './pages/main/Main'
import ParkingListMain from './pages/parking list/ParkingListMain'
import ParkingShow from './pages/parking list/ParkingShow'
import SelectSpot from './pages/parking list/SelectSpot'
import BookedTicket from './pages/booking ticket page/BookedTicket'
import History from './pages/history page/History'
import Profile from './pages/main/Profile'

const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<StartingLayout />} />
        <Route path='/login' element={<Login />} />
        <Route path='/main' element={<Main />} />
        <Route path='/all-parking' element={<ParkingListMain />} />
        <Route path='/all-parking/parking-show/:id' element={<ParkingShow />} />
        <Route path='/all-parking/select-spot/:id' element={<SelectSpot />} />
        <Route path='/booked-ticket' element={<BookedTicket />} />
        <Route path='/history' element={<History />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
    </div>
  )
}

export default App
