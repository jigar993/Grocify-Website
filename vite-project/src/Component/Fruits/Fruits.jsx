import React from 'react'
import Categorypage from '../Categorypage/Categorypage'
import BgFruits from '../../assets/fruits-banner.jpg'




const Fruits = () => {
  return (
    <div>
      <Categorypage
        title="Fruits & Veggis"
        bgImage={BgFruits}
        Categories={["fruits"]}
      />
    </div>
  );
}

export default Fruits
