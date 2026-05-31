// import React from 'react'
import Footer from './components/Footer'
import More from './components/More'
import Nav from './components/Nav'
import Questions from './components/Questions'
import Subscription from './components/Subscription'
import Trenda from './components/Trenda'

function App() {
  return (
    <div className='bg-black  text-white'>
      <Nav />
      <div className='px-30'>
        <Trenda />
        <More />
        <Questions />
        <Subscription />
        <Footer />
      </div>
    </div>
  )
}

export default App