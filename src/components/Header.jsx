import React from 'react'

function Header() {
  return (
    <>
    <div class="top-bar-area text-light">
        <div class="container">
            <div class="row align-center">
                <div class="col-lg-9">
                    <div class="flex-item left">
                        <p>
                            That's right, we only sell 100% organic
                        </p>
                        <ul>
                            <li>
                                <i class="fas fa-map-marker-alt"></i> Nairobi, Karen banda lane
                            </li>
                            <li>
                                <i class="fas fa-phone-alt"></i> +4733378901
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="col-lg-3 text-end">
                    <div class="social">
                        <ul>
                            <li>
                                <a href="#">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <i class="fab fa-twitter"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <i class="fab fa-youtube"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <i class="fab fa-linkedin-in"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <header>
      
        <nav class="navbar mobile-sidenav inc-shape navbar-common navbar-sticky navbar-default validnavs">

            
            <div class="top-search">
                <div class="container-xl">
                    <div class="input-group">
                        <span class="input-group-addon"><i class="fa fa-search"></i></span>
                        <input type="text" class="form-control" placeholder="Search"/>
                        <span class="input-group-addon close-search"><i class="fa fa-times"></i></span>
                    </div>
                </div>
            </div>
            

            <div class="container d-flex justify-content-between align-items-center">            
                

                
                <div class="navbar-header">
                    <button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
                        <i class="fa fa-bars"></i>
                    </button>
                    <a class="navbar-brand" href="index.html.htm">
                        <img src={require("../assets/img/1WARA/Green Circular Farm Organic Leaf Agriculture Farming Logo.png")} class="logo" alt="Logo"/>
                    </a>
                </div>
                
                <div class="main-nav-content">
                   
                    <div class="collapse navbar-collapse" id="navbar-menu">

                        <img src="assets/img/logo.png" alt="Logo"/>
                        <button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
                            <i class="fa fa-times"></i>
                        </button>
                        
                        <ul class="nav navbar-nav navbar-right" data-in="fadeInDown" data-out="fadeOutUp">
                            <li class="dropdown">
                                <a href="#" class="dropdown-toggle" data-toggle="dropdown">Home</a>
                                <ul class="dropdown-menu">
                                    <li><a href="index.html.htm">Agriculture</a></li>
                                    <li><a href="index-3.html.htm">Farm Shop</a></li>
                                    <li><a href="index-2.html.htm">Organic Farm</a></li>
                                </ul>
                            </li>
                            <li class="dropdown">
                                <a href="#" class="dropdown-toggle" data-toggle="dropdown">Pages</a>
                                <ul class="dropdown-menu">
                                    <li><a href="about-us.html.htm">About Us</a></li>
                                    <li><a href="team.html.htm">Team</a></li>
                                    <li><a href="team-details.html.htm">Team Details</a></li>
                                    <li><a href="contact-us.html.htm">Contact Us</a></li>
                                    <li><a href="faq.html.htm">Faq</a></li>
                                    <li><a href="404.html.htm">Error Page</a></li>
                                </ul>
                            </li>
                            <li class="dropdown">
                                <a href="project.html.htm" class="dropdown-toggle" data-toggle="dropdown">Projects</a>
                                <ul class="dropdown-menu">
                                    <li><a href="project.html.htm">Project</a></li>
                                    <li><a href="project-details.html.htm">Project Details</a></li>
                                </ul>
                            </li>
                            <li class="dropdown">
                                <a href="#" class="dropdown-toggle" data-toggle="dropdown">Services</a>
                                <ul class="dropdown-menu">
                                    <li><a href="services.html.htm">Services Version One</a></li>
                                    <li><a href="services-2.html.htm">Services Version Two</a></li>
                                    <li><a href="services-details.html.htm">Services Details</a></li>
                                </ul>
                            </li>
                            <li class="dropdown">
                                <a href="#" class="dropdown-toggle" data-toggle="dropdown">Blog</a>
                                <ul class="dropdown-menu">
                                    <li><a href="blog-standard.html.htm">Blog Standard</a></li>
                                    <li><a href="blog-with-sidebar.html.htm">Blog With Sidebar</a></li>
                                    <li><a href="blog-2-colum.html.htm">Blog Grid Two Colum</a></li>
                                    <li><a href="blog-3-colum.html.htm">Blog Grid Three Colum</a></li>
                                    <li><a href="blog-single.html.htm">Blog Single</a></li>
                                    <li><a href="blog-single-with-sidebar.html.htm">Blog Single With Sidebar</a></li>
                                </ul>
                            </li>
                            <li class="dropdown">
                                <a href="#" class="dropdown-toggle" data-toggle="dropdown">Shop</a>
                                <ul class="dropdown-menu">
                                    <li><a href="shop.html.htm">Shop</a></li>
                                    <li><a href="shop-single.html.htm">Shop Single</a></li>
                                    <li><a href="shop-single-thumb-only.html.htm">Shop Single Two</a></li>
                                </ul>
                            </li>
                        </ul>
                    </div>

                    <div class="attr-right">
                        
                        <div class="attr-nav">
                            <ul>
                                <li class="contact">
                                    <div class="call">
                                        <div class="icon">
                                            <i class="fas fa-comments-alt-dollar"></i>
                                        </div>
                                        <div class="info">
                                            <p>Have any Questions?</p>
                                            <h5><a href="mailto:info@crysta.com">info@wara.com</a></h5>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        

                    </div>

                    
                    <div class="overlay-screen"></div>
                   

                </div>
             

            </div>   
        </nav>
       
    </header>
    </>
  )
}

export default Header