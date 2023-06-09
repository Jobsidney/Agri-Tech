import React from 'react'

function WhyChoose() {
  return (
    <>
    <div class="services-area overflow-hidden default-padding bottom-less">
    <div class="container">
        <div class="heading-left">
            <div class="row">
                <div class="col-lg-5">
                    <h1 class="text-invisible">
                        Services
                    </h1>
                    <h5>What we do</h5>
                    <h2>
                        Why Choose Our Fresh Organic Foods
                    </h2>
                </div>
                <div class="col-lg-6 offset-lg-1">
                    <p>
                    We are Accurate and easy to use Farm Management Information Systems/Applications because  of its fundamental importance for a successful operational agricultural sector. Enabled farmers to sell their products faster to avoid wastage of food through.
                    </p>
                    <a class="btn circle  btn-theme secondary radius animation" href="#">View All <i class="fas fa-angle-right"></i></a>
                </div>
            </div>
        </div>
    </div>
    <div class="services-box">
      
        <div class="shape-illustration">
            <img src={require("../assets/img/shape/6.png")} alt="Shape"/>
        </div>
        
        <div class="container-full">
            <div class="services-items">
                <div class="row">
                    
                    <div class="single-item col-lg-3 col-md-6">
                        <div class="item">
                            <div class="thumb">
                                <img src={require("../assets/img/services/1.jpg")} alt="Thumb"/>
                                <div class="content">
                                    <div class="icon">
                                        <i class="flaticon-fertilizer"></i>
                                    </div>
                                    <div class="title">
                                        <h5><a href="#"><strong>Agriculture</strong> Products</a></h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
               
                    <div class="single-item col-lg-3 col-md-6">
                        <div class="item">
                            <div class="thumb">
                                <img src={require("../assets/img/services/2.jpg")} alt="Thumb"/>
                                <div class="content">
                                    <div class="icon">
                                        <i class="flaticon-vegetable"></i>
                                    </div>
                                    <div class="title">
                                        <h5><a href="#"><strong>Fresh</strong> Vegetables</a></h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                  
                    <div class="single-item col-lg-3 col-md-6">
                        <div class="item">
                            <div class="thumb">
                                <img src={require("../assets/img/services/3.jpg")} alt="Thumb"/>
                                <div class="content">
                                    <div class="icon">
                                        <i class="flaticon-honeycomb"></i>
                                    </div>
                                    <div class="title">
                                        <h5><a href="#"><strong>Oragnic</strong> Products</a></h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                  
                    <div class="single-item col-lg-3 col-md-6">
                        <div class="item">
                            <div class="thumb">
                                <img src={require("../assets/img/services/4.jpg")} alt="Thumb"/>
                                <div class="content">
                                    <div class="icon">
                                        <i class="flaticon-grain"></i>
                                    </div>
                                    <div class="title">
                                        <h5><a href="#"><strong>Dairy</strong> Products</a></h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                   
                </div>
            </div>
        </div>
    </div>
</div>


<div class="fun-factor-area default-padding-bottom">
        
        <div class="illustration wow fadeInDown">
            <img src={require("../assets/img/thumb/5.png")} alt="Illustration"/>
        </div>
     
        <div class="container">
            <div class="fun-fact-items text-center">
                <h2 class="text-invisible">Achivement</h2>
                <div class="row">
                    <div class="col-lg-3 col-md-6 item">
                        <div class="fun-fact">
                            <div class="timer" data-to="687" data-speed="5000">687</div>
                            <span class="medium">Agriculture Products</span>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 item">
                        <div class="fun-fact">
                            <div class="timer" data-to="655" data-speed="5000">655</div>
                            <span class="medium">Expert Farmers</span>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 item">
                        <div class="fun-fact">
                            <div class="timer" data-to="450" data-speed="5000">450</div>
                            <span class="medium">Units of Cattle</span>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 item">
                        <div class="fun-fact">
                            <div class="timer" data-to="1200" data-speed="5000">1200</div>
                            <span class="medium">Hectares of farm</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


</>
  )
}

export default WhyChoose