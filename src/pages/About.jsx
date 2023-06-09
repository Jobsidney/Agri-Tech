import React from 'react'

function About() {
  return (
    <div class="about-style-one-area default-padding">

        
    <div class="shape-right-top">
        <img src={require("../assets2/img/shape/leaf.png")} alt="Image not found"/>
    </div>
    

    <div class="container">
        <div class="row align-center">
            <div class="col-xl-5 col-lg-6 about-style-one pr-50 pr-md-15 pr-xs-15">
                <div class="thumb">
                    <img src={require("../assets2/img/about/5.jpg")} alt="Image Not Found"/>
                    <div class="sub-item">
                        <img src={require("../assets2/img/about/1.jpg")} alt="Image Not Found"/>
                    </div>
                </div>
            </div>
            <div class="col-xl-7 col-lg-6 about-style-one">
                <div class="row align-center">
                    <div class="col-xl-7 col-lg-12">
                        <h2 class="heading">Agriculture For <br/> Future Development</h2>
                        <p>
                        Climate change is a real and present threat to African food security that is only set to get worse. Compounded with population growth, severe soil degradation across much of the continent, weak and disconnected markets, and limited access to up to date weather information, the situation could be very bleak. Better access to information through digital technology platforms however can help farmers to overcome some of these barriers to adaptation and growth.


                        </p>
                        <ul class="check-solid-list mt-20">
                            <li>Organic food contains more vitamins</li>
                            <li>Eat organic because supply meets demand</li>
                            <li>Organic food is never irradiated</li>
                        </ul>
                    </div>
                    <div class="col-xl-5 col-lg-12 pl-50 pl-md-15 pl-xs-15">
                        <div class="top-product-item">
                            <img src={require("../assets2/img/icon/1.svg").default} alt="Icon"/>
                            <h5><a href="#">Natural Farming</a></h5>
                            <p>
                                Farmers produce best organic produce 
                            </p>
                        </div>
                        <div class="top-product-item">
                            <img src={require("../assets2/img/icon/2.svg").default} alt="Icon"/>
                            <h5><a href="#">Quality Products</a></h5>
                            <p>
                                We ensure the buyer/vender gets the best products available on time from any farmer
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default About
