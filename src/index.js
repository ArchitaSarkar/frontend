import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter,Route,Routes} from 'react-router-dom';
import './index.css';
import HomePage from './ḷanding_page/home/HomePage';
import AboutPage from './ḷanding_page/about/AboutPage';
import SupportPage from './ḷanding_page/support/SupportPage';
import PricingPage from './ḷanding_page/pricing/PricingPage';
import ProductsPage from './ḷanding_page/products/ProductsPage';
import SignupPage from './ḷanding_page/signup/SignupPage';
import Navbar from './ḷanding_page/Navbar';
import Footer from './ḷanding_page/Footer';
import NotFound from './ḷanding_page/NotFound';

// import reportWebVitals from './reportWebVitals';   
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <BrowserRouter>
 <Navbar/>
 <Routes>
  <Route path='/' element={<HomePage/>}/>
  <Route path='/signup' element={<SignupPage/>}/>
  <Route path='/about' element={<AboutPage/>}/>
  <Route path='/products' element={<ProductsPage/>}/>
  <Route path='/pricing' element={<PricingPage/>}/>
  <Route path='/support' element={<SupportPage/>}/>
  <Route path='*' element={<NotFound/>}/>
 </Routes>
 <Footer/>
</BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
