import React from 'react'

function BlogSection() {
  return (
    <div class="blog-area home-blog blog-grid default-padding bottom-less">
        <div class="container">
            <div class="row">
                <div class="col-lg-8 offset-lg-2">
                    <div class="site-heading text-center">
                        <h5 class="sub-title">Awesome Gallery</h5>
                        <h2 class="title">Gallery Of Our Products</h2>
                        <div class="devider"></div>
                    </div>
                </div>
            </div>
        </div>
    <div class="container">
        <div class="row">
            <div class="col-lg-6 col-md-12 mb-30">
                <div class="blog-style-one">
                    <div class="thumb">
                        <a href="blog-single-with-sidebar.html.htm"><img src={require("../assets2/img/blog/v1.jpg")} alt="Image Not Found"/></a>
                        <div class="date"><strong>18</strong> <span>Apr, 22</span></div>
                    </div>
                    <div class="info">
                        <div class="meta">
                            <ul>
                                <li>
                                    <a href="#"><i class="fas fa-user-circle"></i> Admin</a>
                                </li>
                                <li>
                                    <a href="#"><i class="fas fa-comments"></i> 26 Comments</a>
                                </li>
                            </ul>
                        </div>
                        <h4 class="title">
                            <a href="blog-single-with-sidebar.html.htm">Announcing if attachment resolution sentiments Possession ye no mr unaffected remarkably</a>
                        </h4>
                    </div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6 mb-30">
                <div class="blog-style-one">
                    <div class="thumb">
                        <a href="blog-single-with-sidebar.html.htm"><img src={require("../assets2/img/blog/v2.jpg")} alt="Image Not Found"/></a>
                        <div class="date"><strong>15</strong> <span>Jul, 22</span></div>
                    </div>
                    <div class="info">
                        <div class="meta">
                            <ul>
                                <li>
                                    <a href="#"><i class="fas fa-user-circle"></i> User</a>
                                </li>
                                <li>
                                    <a href="#"><i class="fas fa-comments"></i> 35 Comments</a>
                                </li>
                            </ul>
                        </div>
                        <h4 class="title">
                            <a href="blog-single-with-sidebar.html.htm">Considered imprudence of he friendship day</a>
                        </h4>
                    </div>
                </div>
            </div>
            <div class="col-lg-3 col-md-6 mb-30">
                <div class="blog-style-one">
                    <div class="thumb">
                        <a href="blog-single-with-sidebar.html.htm"><img src={require("../assets2/img/blog/v3.jpg")} alt="Image Not Found"/></a>
                        <div class="date"><strong>24</strong> <span>Feb, 22</span></div>
                    </div>
                    <div class="info">
                        <div class="meta">
                            <ul>
                                <li>
                                    <a href="#"><i class="fas fa-user-circle"></i> User</a>
                                </li>
                                <li>
                                    <a href="#"><i class="fas fa-comments"></i> 12 Comments</a>
                                </li>
                            </ul>
                        </div>
                        <h4 class="title">
                            <a href="blog-single-with-sidebar.html.htm">Overcame breeding or concerns removing past</a>
                        </h4>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default BlogSection
