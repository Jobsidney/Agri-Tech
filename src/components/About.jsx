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
                            There are many variations of passages of ipsum available but the majority have suffered alteration in some form by injected humor or random word which don’t look even. Comparison new ham melancholy son themselves.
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
                                Resolve parties but trying she shewing of moment.
                            </p>
                        </div>
                        <div class="top-product-item">
                            <img src={require("../assets2/img/icon/2.svg").default} alt="Icon"/>
                            <h5><a href="#">Quality Products</a></h5>
                            <p>
                                Always parties but trying she shewing of moment.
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
