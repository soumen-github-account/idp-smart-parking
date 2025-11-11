import React from 'react'
import NavDesktop from '../../components/navbar/NavDesktop'
import NavMobile from '../../components/navbar/NavMobile'
import NavSystem from '../../components/navbar/NavSystem'
import Header from '../../components/mainComponent/Header'
import Category from '../../components/mainComponent/Category'
import ParkingList from '../../components/mainComponent/ParkingList'

const Main = () => {
  return (
    <div className='md:px-30 px-2'>
        <NavDesktop />
        <NavMobile />
        <div className='sm:pt-23 pt-17'>
        <Header />
        <p className='mt-4 font-medium text-t1'>Categories</p>
        <Category />
        <ParkingList />
        </div>
        {/* <NavSystem /> */}
    </div>
  )
}

export default Main
