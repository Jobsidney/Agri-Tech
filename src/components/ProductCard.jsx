import React from 'react'

function ProductCard({data}) {
  return (
    <div class="product">
                        <div class="product-contents">
                            <div class="product-image">
                                {data ? <span class="onsale">Sale!</span> : ""}
                                <a href="shop-single.html.htm">
                                    <img src={require("../assets/img/product/1.png")} alt="Product"/>
                                </a>
                                <div class="shop-action">
                                    <ul>
                                        <li class="cart">
                                            <a href="#"><span>Add to cart</span></a>
                                        </li>
                                        <li class="wishlist">
                                            <a href="#"><span>Add to wishlist</span></a>
                                        </li>
                                        <li class="quick-view">
                                            <a href="#"><span>Quick view</span></a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="product-caption">
                                <div class="product-tags">
                                    <a href="#">Vegetables</a>
                                    <a href="#">Winter</a>
                                </div>
                                <h4 class="product-title">
                                    <a href="shop-single.html.htm">Organic Carrot</a>
                                </h4>
                                <div class="review-count">
                                    <div class="rating">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star-half-alt"></i>
                                    </div>
                                    <span>8 Review</span>
                                </div>
                                <div class="price">
                                    {data ? <span><del>$8.00</del></span>: ""}
                                    <span>$5.00</span>
                                </div>
                            </div>
                        </div>
                    </div>
  )
}

export default ProductCard
