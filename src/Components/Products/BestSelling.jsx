import React, { useState } from 'react'
import Product from './Product'
import products from "../Products/ProductArray"

const BestSelling = () => {
    const [sliceStart, setSliceStart] = useState(2)
    const [sliceEnd, setSliceEnd] = useState(6)
    console.log(products)
    return (
        <div >
            <div style={{ display: "flex", justifyContent: "space-between", padding: "20px" }}>
                <h1>Category</h1>
                <div style={{ display: "flex", gap: "10px", width: "10%", border: "1px solid blue", justifyContent: "space-between" }}>
                    {/* negative */}
                    <div style={{ padding: "10px", border: " 2px solid green" }} onClick={() => {
                        if (sliceStart <= 0) {
                            setSliceStart(0)
                        } else {
                            setSliceStart(sliceStart - 1)
                             setSliceEnd(sliceEnd - 1)
                        }
                    }}>-</div>
                    {/* positive */}
                    <div style={{ padding: "10px", border: " 2px solid green" }} onClick={()=> {
                        if(sliceEnd >= products.length -1){
                             setSliceEnd(products.length - 1 )
                        }else{
                               setSliceEnd(sliceEnd + 1)
                               setSliceStart(sliceStart + 1)
                        }
                    }}>+</div>
                </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap" }}>
                {
                    products.slice(sliceStart, sliceEnd).map((ele, idx) => <Product key={idx} pro={ele} />)
                }

            </div>

        </div>
    )
}

export default BestSelling
