import React from 'react'
import ProductCard from './ProductCard'

function Products() {
  return (
    <div class="product-style-one-area default-padding-bottom">
        <div class="container">
            <div class="row">
                <div class="col-lg-8 offset-lg-2">
                    <div class="site-heading text-center">
                        <h5 class="sub-title">Our Customers’ Choice</h5>
                        <h2 class="title">Featured Products</h2>
                        <div class="devider"></div>
                    </div>
                </div>
            </div>
        </div>
        <div class="container">
            <div class="row">
                <div class="vt-products text-center columns-4">

                   
                    <ProductCard/>
                    <ProductCard/>
                    <ProductCard data={true}/>
                    <ProductCard/>
                </div>
            </div>
        </div>
    </div>
                   
  )
}

export default Products
