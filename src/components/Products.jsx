import React from 'react'

function Products() {
  return (
    <div class="our-product-area text-center default-padding bottom-less">
    <div class="container">
        <div class="row">
            <div class="col-lg-8 offset-lg-2">
                <div class="site-heading text-center">
                    <h4>Our Product</h4>
                    <h2>Fresh & Organic Product</h2>
                </div>
            </div>
        </div>
    </div>
    <div class="container">
        <div class="row">
            
            <div class="col-lg-3 col-md-6 single-product">
                <div class="item">
                    <div class="thumb">
                        <img src={require("../assets/img/product/1.png")} alt="Thumb"/>
                        <a href="#"><i class="fas fa-shopping-cart"></i></a>
                    </div>
                    <div class="info">
                        <div class="product-rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <h4><a href="#">Broccoli</a></h4>
                        <h5 class="price"><del>$29.00</del> $20.00</h5>
                    </div>
                </div>
            </div>
        
            <div class="col-lg-3 col-md-6 single-product">
                <div class="item">
                    <div class="offer">
                        -20% Off
                    </div>
                    <div class="thumb">
                        <img src={require("../assets/img/product/2.png")} alt="Thumb"/>
                        <a href="#"><i class="fas fa-shopping-cart"></i></a>
                    </div>
                    <div class="info">
                        <div class="product-rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <h4><a href="#">Fresh Apple</a></h4>
                        <h5 class="price"><del>$45.00</del> $30.00</h5>
                    </div>
                </div>
            </div>
            
            <div class="col-lg-3 col-md-6 single-product">
                <div class="item">
                    <div class="thumb">
                        <img src={require("../assets/img/product/3.png")} alt="Thumb"/>
                        <a href="#"><i class="fas fa-shopping-cart"></i></a>
                    </div>
                    <div class="info">
                        <div class="product-rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <h4><a href="#">Natural tomatoes</a></h4>
                        <h5 class="price"><del>$18.00</del> $10.00</h5>
                    </div>
                </div>
            </div>
           
            <div class="col-lg-3 col-md-6 single-product">
                <div class="item">
                    <div class="offer">
                        -30% Off
                    </div>
                    <div class="thumb">
                        <img src={require("../assets/img/product/4.png")} alt="Thumb"/>
                        <a href="#"><i class="fas fa-shopping-cart"></i></a>
                    </div>
                    <div class="info">
                        <div class="product-rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <h4><a href="#">Fresh Orange</a></h4>
                        <h5 class="price"><del>$36.00</del> $24.00</h5>
                    </div>
                </div>
            </div>
          
        </div>
    </div>
</div>
  )
}

export default Products
