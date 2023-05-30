import React from 'react'
import background from '../assets2/img/banner/17.jpg'
function Hero() {
  return (
   
    <div class="bannerFull navigation-circle text-light banner-style-one zoom-effect overflow-hidden ">
        
    <div class="banner-fade">
       
        <div class="bannerFull bannerImage bg-cover shadow dark ">
            <div class=" banner-style-one carousel-inner carousel-zoom">
                <div class="banner-thumb bg-cover shadow dark " style={{backgroundImage: `url(${background})`}}></div>
                <div class="container bannerFull ">
                    <div class="row align-center ">
                        <div class="col-xl-7">
                            <div class="content bannerFull  d-flex flex-column justify-content-center " >
                                <h4 class="animated slideInDown " style={{width:"fit-content"}}>Original & Natural</h4>
                                <h2 class="animated slideInRight" data-animation="animated zoomInLeft" style={{width:"fit-content"}}><strong>Organic Agriculture</strong> Farming Products</h2>
                                <p class="animated slideInLeft">
                                    Dissuade ecstatic and properly saw entirely sir why laughter endeavor. In on my jointure horrible margaret suitable he followed.
                                </p>
                                <div class="btn btn-theme btn-md radius animation animated slideInRight " style={{width:"fit-content"}}>
                                    <a class="" href="about-us.html.htm">Discover More</a>
                                </div>
                               
                            </div>
                        </div>
                    </div>
                </div>
            </div>
           
           {/* <div class="swiper-slide banner-style-one">
                <div class="banner-thumb bg-cover shadow dark" style={{background: "url(assets/img/banner/2.jpg)"}}></div>
                <div class="container">
                    <div class="row align-center">
                        <div class="col-xl-7">
                            <div class="content">
                                <h4>Handmade Products</h4>
                                <h2><strong>Agriculture Matter</strong> Good production</h2>
                                <p>
                                    Dissuade ecstatic and properly saw entirely sir why laughter endeavor. In on my jointure horrible margaret suitable he speedily.
                                </p>
                                <div class="button">
                                    <a class="btn btn-theme secondary btn-md radius animation" href="about-us.html.htm">Discover More</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
           

        </div>

       
        <div class="swiper-button-prev"></div>
        <div class="swiper-button-next"></div>

    </div>        
</div>

  )
}

export default Hero
