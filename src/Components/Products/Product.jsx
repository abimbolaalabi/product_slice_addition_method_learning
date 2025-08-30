import React, { useState } from 'react'
import "./Product.css"
import { CiHeart } from "react-icons/ci";
import { FaRegStar } from "react-icons/fa";
const Product = ({ pro }) => {
  const [count, setCount] = useState(1)


  return (

    <div className='product_container'>
      <div className='product_child'>
        {/* image */}
        <div className='img' style={{ backgroundImage: `url(${pro.img})` }}>
          {/* discount  */}
          {
            pro.discount && (
              <div className='discount'>
                {pro.discount}
              </div>
            )
          }

          {/* heartIcon */}
          <div className='heart_icon'>
            <CiHeart className='H_icon' />
          </div>
        </div>
        {/* content */}
        <div>
          <h3>{pro.title}</h3>
          {/* Rating */}
          <div className='Rating'>
            <p>{pro.unit}</p>
            {/* rating Fig */}
            <div className='rating'>
              <FaRegStar />
              <p>4.5</p>
            </div>

          </div>
          {/* price */}
          <div>
            <h1>${pro.price}</h1>
          </div>
          {/* countWrapper */}
          <div className='count_Wrapper'>
            {/* counts */}
            <div className='counts' >
              {/* negative */}
              <div className='neg' onClick={() => {
                if (count <= 0) {
                  setCount(0)
                } else { setCount(count - 1) }
              }}>
                -
              </div>
              {/* num */}
              <div>
                <p>{count}</p>
              </div>
              {/* positive */}
              <div className='pos' onClick={() => {
                if (count >= 0) {
                  setCount(count + 1)
                } else {
                  setCount(0)
                }
              }}>+</div>
            </div>
            {/* cart */}
            <div className='text'>
              <h3>Add to Cart</h3>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default Product
