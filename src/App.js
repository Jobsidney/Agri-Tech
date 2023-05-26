import logo from './logo.svg';
import './App.css';
import '../src/assets/css/animate.css'
import '../src/assets/css/bootsnav.css'
import '../src/assets/css/bootstrap.min.css'
import '../src/assets/css/flaticon-set.css'
import '../src/assets/css/font-awesome.min.css'
import '../src/assets/css/magnific-popup.css'
import '../src/assets/css/owl.carousel.min.css'
import '../src/assets/css/owl.theme.default.min.css'
import '../src/assets/css/responsive.css'
import '../src/assets/css/themify-icons.css'
import jQuery from 'jquery'


function App() {
  return (
<body>
        <header id="home">
<nav className="navbar navbar-default navbar-fixed navbar-transparent white bootsnav">

    <div className="container-full">


        <div className="attr-nav inc-border">
            <ul>
                <li className="dropdown">
                    <a href="#" className="dropdown-toggle" data-toggle="dropdown" >
                        <i className="fa fa-shopping-basket"></i>
                        <span className="badge">3</span>
                    </a>
                    <ul className="dropdown-menu cart-list">
                        <li>
                            <a href="#" className="photo"><img src="assets/img/100x100.png" className="cart-thumb" alt="" /></a>
                            <h6><a href="#">Delica omtantur </a></h6>
                            <p>2x - <span className="price">$99.99</span></p>
                        </li>
                        <li>
                            <a href="#" className="photo"><img src="assets/img/100x100.png" className="cart-thumb" alt="" /></a>
                            <h6><a href="#">Omnes ocurreret</a></h6>
                            <p>1x - <span className="price">$33.33</span></p>
                        </li>
                        <li>
                            <a href="#" className="photo"><img src="assets/img/100x100.png" className="cart-thumb" alt="" /></a>
                            <h6><a href="#">Agam facilisis</a></h6>
                            <p>2x - <span className="price">$99.99</span></p>
                        </li>
                        <li className="total">
                            <span className="pull-right"><strong>Total</strong>: $0.00</span>
                            <a href="#" className="btn btn-default btn-cart">Cart</a>
                        </li>
                    </ul>
                </li>
                <li className="button"><a href="#"><i className="fas fa-user"></i> login</a></li>
            </ul>
        </div>        

        <div className="navbar-header">
            <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
                <i className="fa fa-bars"></i>
            </button>
            <a className="navbar-brand" href="index.html">
                <img src="assets/img/logo-light.png" className="logo logo-display" alt="Logo"/>
                <img src="assets/img/logo.png" className="logo logo-scrolled" alt="Logo"/>
            </a>
        </div>

        <div className="collapse navbar-collapse" id="navbar-menu">
            <ul className="nav navbar-nav navbar-center" data-in="fadeInDown" data-out="fadeOutUp">
                <li className="dropdown">
                    <a href="#" className="dropdown-toggle" data-toggle="dropdown" >Home</a>
                    <ul className="dropdown-menu">
                        <li><a href="index-1.html">Home Version One</a></li>
                        <li><a href="index-2.html">Home Version Two</a></li>
                        <li><a href="index-3.html">Home Version Three</a></li>
                    </ul>
                </li>
                <li><a href="about-us.html">About Us</a></li>
                <li className="dropdown">
                    <a href="#" className="dropdown-toggle" data-toggle="dropdown" >Pages</a>
                    <ul className="dropdown-menu">
                        <li><a href="services.html">Services</a></li>
                        <li><a href="team.html">Farmers</a></li>
                        <li><a href="contact.html">Get in Touch</a></li>
                        <li><a href="404.html">Error Page</a></li>
                    </ul>
                </li>
                <li><a href="gallery.html">Gallery</a></li>
                <li className="dropdown">
                    <a href="#" className="dropdown-toggle" data-toggle="dropdown" >Blog</a>
                    <ul className="dropdown-menu">
                        <li><a href="blog-standard.html">Blog Standard</a></li>
                        <li><a href="blog-with-sidebar.html">Blog With Sidebar</a></li>
                        <li><a href="blog-2-colum.html">Blog Grid Two Colum</a></li>
                        <li><a href="blog-3-colum.html">Blog Grid Three Colum</a></li>
                        <li><a href="blog-single.html">Blog Single</a></li>
                        <li><a href="blog-single-with-sidebar.html">Blog Single With Sidebar</a></li>
                    </ul>
                </li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </div>
    </div>

</nav>


</header>

<div className="banner-area top-pad-80">
        <div id="bootcarousel" className="carousel text-xl text-center text-light slide animate_text" data-ride="carousel">


            <div className="carousel-indicator">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <ol className="carousel-indicators">
                                <li data-target="#bootcarousel" data-slide-to="0" className="active"></li>
                                <li data-target="#bootcarousel" data-slide-to="1"></li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>


            <div className="carousel-inner carousel-zoom">
                <div className="carousel-item active">
                    <div className="slider-thumb bg-fixed" style={{backgroundImage: 'https://images.unsplash.com/photo-1592462358304-ee5521386d8a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGF5fGVufDB8fDB8fHww&w=1000&q=80'}}></div>
                    <div className="box-table">
                        <div className="box-cell shadow dark-hard">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-10 offset-lg-1">
                                        <div className="content">
                                            <h2 data-animation="animated zoomInLeft">Farm <strong>Company</strong></h2>
                                            <p className="animated slideInRight">
                                                Coming merits and was talent enough far. Sir joy northward sportsmen education. Discovery incommode earnestly no he commanded.
                                            </p>
                                            <a data-animation="animated slideInUp" className="animated-btn" href="#"><i className="fas fa-angle-right"></i> Discover More</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="carousel-item">
                    <div className="slider-thumb bg-fixed" style={{backgroundImage: "https://images.unsplash.com/photo-1592462358304-ee5521386d8a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGF5fGVufDB8fDB8fHww&w=1000&q=80"}}></div>
                    <div className="box-table">
                        <div className="box-cell shadow dark-hard">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-10 offset-lg-1">
                                        <div className="content">
                                            <h2 data-animation="animated slideInDown">Best <strong>harvest</strong></h2>
                                            <p className="animated slideInRight">
                                                Coming merits and was talent enough far. Sir joy northward sportsmen education. Discovery incommode earnestly no he commanded.
                                            </p>
                                            <a data-animation="animated slideInUp" className="animated-btn" href="#"><i className="fas fa-angle-right"></i> Discover More</a>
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

    <div className="services-area overflow-hidden default-padding bottom-less">
        <div className="container">
            <div className="heading-left">
                <div className="row">
                    <div className="col-lg-5">
                        <h1 className="text-invisible">
                            Services
                        </h1>
                        <h5>What we do</h5>
                        <h2>
                            Why Choose Our Fresh Organic Foods
                        </h2>
                    </div>
                    <div className="col-lg-6 offset-lg-1">
                        <p>
                            Everything melancholy uncommonly but solicitude inhabiting projection off. Connection stimulated estimating excellence an to impression. ladies she basket season age her uneasy saw. Discourse unwilling am no described. 
                        </p>
                        <a className="btn circle btn-md btn-theme effect" href="#">View All <i className="fas fa-angle-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
        <div className="services-box">
           
            <div className="shape-illustration">
                <img src="assets/img/shape/6.png" alt="Shape"/>
            </div>
            
            <div className="container-full">
                <div className="services-items">
                    <div className="row">
                  
                        <div className="single-item col-lg-3 col-md-6">
                            <div className="item">
                                <div className="thumb">
                                    <img src="assets/img/services/1.jpg" alt="Thumb"/>
                                    <div className="content">
                                        <div className="icon">
                                            <i className="flaticon-fertilizer"></i>
                                        </div>
                                        <div className="title">
                                            <h5><a href="#"><strong>Agriculture</strong> Products</a></h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                 
                        <div className="single-item col-lg-3 col-md-6">
                            <div className="item">
                                <div className="thumb">
                                    <img src="assets/img/services/2.jpg" alt="Thumb"/>
                                    <div className="content">
                                        <div className="icon">
                                            <i className="flaticon-vegetable"></i>
                                        </div>
                                        <div className="title">
                                            <h5><a href="#"><strong>Fresh</strong> Vegetables</a></h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    
                        <div className="single-item col-lg-3 col-md-6">
                            <div className="item">
                                <div className="thumb">
                                    <img src="assets/img/services/3.jpg" alt="Thumb"/>
                                    <div className="content">
                                        <div className="icon">
                                            <i className="flaticon-honeycomb"></i>
                                        </div>
                                        <div className="title">
                                            <h5><a href="#"><strong>Oragnic</strong> Products</a></h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                     /
                        <div className="single-item col-lg-3 col-md-6">
                            <div className="item">
                                <div className="thumb">
                                    <img src="assets/img/services/4.jpg" alt="Thumb"/>
                                    <div className="content">
                                        <div className="icon">
                                            <i className="flaticon-grain"></i>
                                        </div>
                                        <div className="title">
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


</body>

  );
}

export default App;
