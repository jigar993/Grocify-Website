import React from 'react'
import Categorypage from '../Categorypage/Categorypage'
import BgAll from '../../assets/all-banner.jpg'
const Allproduct = () => {
  return (
    <div>
      <Categorypage title="All products" bgImage={BgAll} Categories={['All']}/>
    </div>
  )
}

export default Allproduct
