
import Categorypage from '../Categorypage/Categorypage'
import BgSeafood from '../../assets/seafood-banner.jpg'

const Seafood = () => {
  return (
    <div>
      <Categorypage
        title="Meat & fish"
        bgImage={BgSeafood}
        Categories={['meat','seaFood']}
      />
    </div>
  );
}

export default Seafood
