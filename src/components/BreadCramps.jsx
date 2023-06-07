import React from 'react'
import { Link } from 'react-router-dom'

function BreadCramps({title}) {

  return (
    <div class="breadcrumb-area text-center shadow dark bg-fixed text-light" style={{"background-image": "url(../assets/img/banner/8.jpg);"}}>
    <div class="container">
        <div class="row">
            <div class="col-lg-8 offset-lg-2">
                <h1>{title}</h1>
                <ul class="breadcrumb">
                    <li><Link to="/"><i class="fas fa-home"></i> Home</Link></li>
                    <li class="active">{title}</li>
                </ul>
            </div>
        </div>
    </div>
</div>
  )
}

export default BreadCramps