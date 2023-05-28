import React from 'react'

function Gallery() {
  return (
    <div class="gallery-style-one-area default-padding-top">
    <div class="container">
        <div class="row">
            <div class="col-lg-8 offset-lg-2">
                <div class="site-heading text-center">
                    <h5 class="sub-title">Awesome Gallery</h5>
                    <h2 class="title">Gallery Of Our Work</h2>
                    <div class="devider"></div>
                </div>
            </div>
        </div>
    </div>
    <div class="container container-stage">
        <div class="row">
            <div class="col-xl-12">
                <div class="carousel-stage-right carousel-style-one swiper">
            
                    <div class="d-flex flex-row overflow-scroll scrolly">
                       
                        <div class="swiper-slide">
                            <div class="gallery-style-one">
                                <img src={require("../assets2/img/gallery/2.jpg")} alt="Thumb"/>
                                <div class="overlay">
                                    <span>Fruit</span>
                                    <h4><a href="project-details.html.htm">Healthy Food</a></h4>
                                </div>
                            </div>
                        </div>
                        
                        <div class="swiper-slide">
                            <div class="gallery-style-one">
                                <img src={require("../assets2/img/gallery/7.jpg")} alt="Thumb"/>
                                <div class="overlay">
                                    <span>Organic</span>
                                    <h4><a href="project-details.html.htm">Cow Milk</a></h4>
                                </div>
                            </div>
                        </div>
                      
                        <div class="swiper-slide">
                            <div class="gallery-style-one">
                                <img src={require("../assets2/img/gallery/3.jpg")} alt="Thumb"/>
                                <div class="overlay">
                                    <span>Vegetables</span>
                                    <h4><a href="project-details.html.htm">Organic Vegetables</a></h4>
                                </div>
                            </div>
                        </div>
                       
                        <div class="swiper-slide">
                            <div class="gallery-style-one">
                                <img src={require("../assets2/img/gallery/5.jpg")} alt="Thumb"/>
                                <div class="overlay">
                                    <span>Cereals</span>
                                    <h4><a href="project-details.html.htm">Fresh Mandrains</a></h4>
                                </div>
                            </div>
                        </div>
                   
                        <div class="swiper-slide">
                            <div class="gallery-style-one">
                                <img src={require("../assets2/img/gallery/10.jpg")} alt="Thumb"/>
                                <div class="overlay">
                                    <span>Havest</span>
                                    <h4><a href="project-details.html.htm">Crispy Cucumber</a></h4>
                                </div>
                            </div>
                        </div>
                      
                    </div>

                    
                    <div class="swiper-pagination"></div>

                </div>
            </div>
        </div>
    </div>        
</div>
  )
}

export default Gallery