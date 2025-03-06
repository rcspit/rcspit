import React from 'react'
import TeamPage from '../components/TeamPage'
import Image from 'next/image'
import Navbar from '../landing-page/Navbar'

const Teams = () => {
  return (
    <div>
  
          <Image src="/images/RC_Team.png" alt="hero" width={1980} height={1020} className=' max-h-screen'  />
          <TeamPage/> 
    </div>
  )
}

export default Teams