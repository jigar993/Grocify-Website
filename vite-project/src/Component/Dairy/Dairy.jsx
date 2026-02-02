import React from 'react'
import Categorypage from '../Categorypage/Categorypage';
import BgDairy from '../../assets/dairy-banner.jpg'

const Dairy = ({title}) => {
  return (
    <div>
      <Categorypage title="Dairy & Eggs" bgImage={BgDairy} Categories={['dairy']}/>
    </div>
  );
}

export default Dairy
