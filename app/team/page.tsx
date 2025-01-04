import React from 'react'
import TeamPage from '../components/team-page'
import Image from 'next/image'
import Navbar from '../landing-page/navbar1'

const Teams = () => {
  return (
    <div>
        <Navbar />
          <Image src="/images/RC_Team.png" alt="hero" width={1980} height={1020} className=' max-h-screen'  />
          <TeamPage/> 
    </div>
  )
}

export default Teams