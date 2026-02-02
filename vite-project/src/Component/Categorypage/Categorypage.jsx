import React from 'react'
import Banner from '../Banner/Banner'
import Productlist from '../Products/Productlist'
import Card from '../Card/Card'
import Category from '../Category/Category'


const Categorypage = ({title,bgImage,Categories=[]}) => {

  let filteredItems=Categories.includes('All')
   ? Productlist
   : Productlist.filter(item=>Categories.includes(item.category))
  const renderProduct=filteredItems.map(product=>{
    return(
      <Card image={product.image} title={product.title} price={product.price}/>
    )
  })

  return (
    <div>
      <Banner title={title} bgImage={bgImage}/>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-350 mx-auto px-10">
        {renderProduct}
      </div>
    </div>
  );
}

export default Categorypage
