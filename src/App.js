import logo from './logo.svg';
import './App.css';
// import '../src/assets/css/animate.css'
// import '../src/assets/css/bootsnav.css'
// import '../src/assets/css/bootstrap.min.css'
// import '../src/assets/css/flaticon-set.css'
// import '../src/assets/css/font-awesome.min.css'
// import '../src/assets/css/magnific-popup.css'
// import '../src/assets/css/owl.carousel.min.css'
// import '../src/assets/css/owl.theme.default.min.css'
// import '../src/assets/css/responsive.css'
// import '../src/assets/css/themify-icons.css'



import '../src/assets2/css/animate.css'
// import '../src/assets/css/bootsnav.css'
import '../src/assets2/css/bootstrap.min.css'
import '../src/assets2/css/flaticon-set.css'
import '../src/assets2/css/font-awesome.min.css'
import '../src/assets2/css/magnific-popup.css'
import '../src/assets2/css/elegant-icons.css'
import '../src/assets2/css/helper.css'
import '../src/assets2/css/shop.css'
import '../src/assets2/css/style.css'
import '../src/assets2/css/swiper-bundle.min.css'
import '../src/assets2/css/themify-icons.css'
import '../src/assets2/css/unit-test.css'

import '../src/assets2/css/validnavs.css'
import jQuery from 'jquery'
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import WhyChoose from './components/WhyChoose';
import Products from './components/Products';
import HomePage from './components/home/HomePage';
import AboutPage from './pages/AboutPage';
import { Route, Routes } from 'react-router-dom';
import ContactPage from './pages/ContactPage';


function App() {
  return (
<body>
<Header/>
<Routes>
  <Route path='/' element={<HomePage/>}></Route>
  <Route path='/aboutWara' element={<AboutPage/>}></Route>
  <Route path='/contact' element={<ContactPage/>}></Route>
</Routes>

<Footer/>

</body>

  );
}

export default App;
