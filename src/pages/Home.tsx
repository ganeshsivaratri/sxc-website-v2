/* =========================================================
   HOME PAGE
   The home page is a stack of sections, in this order.
   Every section is its own component under components/home/.
   ========================================================= */

import HomeHero from '../components/home/HomeHero'
import BuildTicker from '../components/home/BuildTicker'
import InterviewPriority from '../components/home/InterviewPriority'
import FakeVsReal from '../components/home/FakeVsReal'
import WhatIsSXC from '../components/home/WhatIsSXC'
import HomeCTA from '../components/home/HomeCTA'
import './Home.css'

function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <BuildTicker />
      <InterviewPriority />
      <FakeVsReal />
      <WhatIsSXC />
      <HomeCTA />
    </main>
  )
}

export default Home
