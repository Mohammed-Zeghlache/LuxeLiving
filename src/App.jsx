import { Routes, Route } from "react-router-dom";
import './App.css';

import Header from "./assets/Meubles-project/Homee/Header/Header";
import Header2 from "./assets/Meubles-project/Shop-m/Header2/Header2";
import Page1 from "./assets/Meubles-project/Homee/1st-page/Page1";
import Page2 from "./assets/Meubles-project/Homee/2nd-page/Page2";
import Page3 from "./assets/Meubles-project/Homee/3rd-page/Page3";
import Page4 from "./assets/Meubles-project/Homee/4th-page/Page4";
import Page5 from "./assets/Meubles-project/Homee/5th-page/Page5";
import Page6 from "./assets/Meubles-project/Homee/6th-page/Page6";
import Page7 from "./assets/Meubles-project/Homee/7th-page/Page7";
import Page8 from "./assets/Meubles-project/Homee/8th-page/Page8";
import Page9 from "./assets/Meubles-project/Homee/9th-page/Page9";
import Ending from "./assets/Meubles-project/Ending-page/Ending";
import Shop1 from "./assets/Meubles-project/Shop-m/page1/Shop1";
import Shop2 from "./assets/Meubles-project/Shop-m/page2/Shop2";
import Shop3 from "./assets/Meubles-project/Shop-m/page3/Shop3";
import Shop4 from "./assets/Meubles-project/Shop-m/page4/Shop4";
import Shop5 from "./assets/Meubles-project/Shop-m/page5/Shop5";
import Header3 from "./assets/Meubles-project/Blog/Header3/Header3";
import Header4 from "./assets/Meubles-project/About-us/Header4/Header4";
import Blog1 from "./assets/Meubles-project/Blog/Page1/Blog1";
import Blog2 from "./assets/Meubles-project/Blog/Page2/Blog2";
import About1 from "./assets/Meubles-project/About-us/About1/About1";
import About2 from "./assets/Meubles-project/About-us/About2/About2";
import About3 from "./assets/Meubles-project/About-us/About3/About3";
// import Discover1 from "./assets/Meubles-project/Discover/page1/discover1.jsx";
// import Discover2 from "./assets/Meubles-project/Discover/page2/discover2.jsx";
// import Discover3 from "./assets/Meubles-project/Discover/page3/Discover3.jsx";
// import Discover4 from "./assets/Meubles-project/Discover/page4/Discover4.jsx";
// import Discover5 from "./assets/Meubles-project/Discover/page5/discover5.jsx";
// import Discover6 from "./assets/Meubles-project/Discover/page6/Discover6.jsx";
// import Discover7 from "./assets/Meubles-project/Discover/page7/Discover7.jsx";
// import Discover8 from "./assets/Meubles-project/Discover/page8/Discover8.jsx";
// import Discover9 from "./assets/Meubles-project/Discover/page9/Discover9.jsx";
// import Discover10 from "./assets/Meubles-project/Discover/page10/Discover10.jsx";
// import Discover11 from "./assets/Meubles-project/Discover/page11/Discover11.jsx";
import View1 from "./assets/Meubles-project/View-More/View1/View1.jsx";
import View2 from "./assets/Meubles-project/View-More/View2/View2.jsx";
import View3 from "./assets/Meubles-project/View-More/View3/View3.jsx";
import View4 from "./assets/Meubles-project/View-More/View4/View4.jsx";
import Disc01 from "./assets/Meubles-project/Disc-View/Disc1/Disc01.jsx";
import Disc1 from "./assets/Meubles-project/Disc-View/Disc1/Disc1.jsx";
import Disc02 from "./assets/Meubles-project/Disc-View/Disc2/Disc02.jsx";
import Disc2 from "./assets/Meubles-project/Disc-View/Disc2/Disc2.jsx";
import Disc03 from "./assets/Meubles-project/Disc-View/Disc3/Disc03.jsx";
import Disc3 from "./assets/Meubles-project/Disc-View/Disc3/Disc3.jsx";
import Disc04 from "./assets/Meubles-project/Disc-View/Disc4/Disc04.jsx";
import Disc4 from "./assets/Meubles-project/Disc-View/Disc4/Disc4.jsx";
import Disc05 from "./assets/Meubles-project/Disc-View/Disc5/Disc05.jsx";
import Disc5 from "./assets/Meubles-project/Disc-View/Disc5/Disc5.jsx";
import Disc06 from "./assets/Meubles-project/Disc-View/Disc6/Disc06.jsx";
import Disc6 from "./assets/Meubles-project/Disc-View/Disc6/Disc6.jsx";
import Disc07 from "./assets/Meubles-project/Disc-View/Disc7/Disc07.jsx";
import Disc7 from "./assets/Meubles-project/Disc-View/Disc7/Disc7.jsx";
import Disc08 from "./assets/Meubles-project/Disc-View/Disc8/Disc08.jsx";
import Disc8 from "./assets/Meubles-project/Disc-View/Disc8/Disc8.jsx";
import Disc09 from "./assets/Meubles-project/Disc-View/Disc9/Disc09.jsx";
import Disc9 from "./assets/Meubles-project/Disc-View/Disc9/Disc9.jsx";
import Disc10 from "./assets/Meubles-project/Disc-View/Disc10/Disc10.jsx";
import Disc010 from "./assets/Meubles-project/Disc-View/Disc10/Disc010.jsx";
import Disc11 from "./assets/Meubles-project/Disc-View/Disc11/Disc11.jsx";
import Disc011 from "./assets/Meubles-project/Disc-View/Disc11/Disc011.jsx";
import Disc12 from "./assets/Meubles-project/Disc-View/Disc12/Disc12.jsx";
import Disc012 from "./assets/Meubles-project/Disc-View/Disc12/Disc012.jsx";
import Disc13 from "./assets/Meubles-project/Disc-View/Disc13/Disc13.jsx";
import Disc013 from "./assets/Meubles-project/Disc-View/Disc13/Disc013.jsx";
import Disc14 from "./assets/Meubles-project/Disc-View/Disc14/Disc14.jsx";
import Disc014 from "./assets/Meubles-project/Disc-View/Disc14/Disc014.jsx";
import Disc15 from "./assets/Meubles-project/Disc-View/Disc15/Disc15.jsx";
import Disc015 from "./assets/Meubles-project/Disc-View/Disc15/Disc015.jsx";
import Disc16 from "./assets/Meubles-project/Disc-View/Disc16/Disc16.jsx";
import Disc016 from "./assets/Meubles-project/Disc-View/Disc16/Disc016.jsx";
import Disc17 from "./assets/Meubles-project/Disc-View/Disc17/Disc17.jsx";
import Disc017 from "./assets/Meubles-project/Disc-View/Disc17/Disc017.jsx";
import Disc18 from "./assets/Meubles-project/Disc-View/Disc18/Disc18.jsx";
import Disc018 from "./assets/Meubles-project/Disc-View/Disc18/Disc018.jsx";
import Disc19 from "./assets/Meubles-project/Disc-View/Disc19/Disc19.jsx";
import Disc019 from "./assets/Meubles-project/Disc-View/Disc19/Disc019.jsx";
import Disc20 from "./assets/Meubles-project/Disc-View/Disc20/Disc20.jsx";
import Disc020 from "./assets/Meubles-project/Disc-View/Disc20/Disc020.jsx";
import PHeader from "./assets/Meubles-project/My-Products/Header-Products/PHeader.jsx";
import Product1 from "./assets/Meubles-project/My-Products/Page1/Product1.jsx";
import Forme1 from "./assets/Meubles-project/Formulaire/Forme1/Forme1.jsx";
import NotFound from "./assets/Meubles-project/NotFound/NotFound.jsx";



function App() {

  return (
    <Routes>

      
        <Route path="/ViewMore" element={
        <>
          <Header2 />
          <View1 />
          <View2 />
          <View3 />
          <View4/>
          <Ending/>
          
        </>
      } />

       <Route path="/Not-Found-Page" element={
        <>
          <NotFound />
          
        </>
      } />

       <Route path="/Form" element={
        <>
          <Forme1 />
        </>
      } />

       <Route path="/My-Products" element={
        <>
          <PHeader />
          <Product1 />
        </>
      } />

     <Route path="/Disc1" element={
        <>
            
              <Disc1 />
              <Disc01 />
            
        </>
      } />

      <Route path="/Disc2" element={
        <>
          <Disc2 />
          <Disc02 />
        </>
      } />

      <Route path="/Disc3" element={
        <>
          <Disc3 />
          <Disc03 />
        </>
      } />

      <Route path="/Disc4" element={
        <>
          <Disc4 />
          <Disc04 />
        </>
      } />

      <Route path="/Disc5" element={
        <>
          <Disc5 />
          <Disc05 />
        </>
      } />

      <Route path="/Disc6" element={
        <>
          <Disc6 />
          <Disc06 />
        </>
      } />
      
      <Route path="/Disc7" element={
        <>
          <Disc7 />
          <Disc07 />
        </>
      } />

      <Route path="/Disc8" element={
        <>
          <Disc8 />
          <Disc08 />
        </>
      } />

      <Route path="/Disc9" element={
        <>
          <Disc9 />
          <Disc09 />
        </>
      } />

         <Route path="/Disc10" element={
        <>
          <Disc10 />
          <Disc010 />
        </>
      } />

      <Route path="/Disc11" element={
        <>
          <Disc11 />
          <Disc011 />
        </>
      } />

      <Route path="/Disc12" element={
        <>
          <Disc12 />
          <Disc012 />
        </>
      } />

      <Route path="/Disc13" element={
        <>
          <Disc13 />
          <Disc013 />
        </>
      } />

      <Route path="/Disc14" element={
        <>
          <Disc14 />
          <Disc014 />
        </>
      } />

      <Route path="/Disc15" element={
        <>
          <Disc15 />
          <Disc015 />
        </>
      } />
      
      <Route path="/Disc16" element={
        <>
          <Disc16 />
          <Disc016 />
        </>
      } />

      <Route path="/Disc17" element={
        <>
          <Disc17 />
          <Disc017 />
        </>
      } />

      <Route path="/Disc18" element={
        <>
          <Disc18 />
          <Disc018 />
        </>
      } />
        <Route path="/Disc19" element={
        <>
          <Disc19 />
          <Disc019 />
        </>
      } />

      <Route path="/Disc20" element={
        <>
          <Disc20 />
          <Disc020 />
        </>
      } />
    

      {/* Route for Blog Page */}

      <Route path="/Blog" element={
        <>
          <Header3 />
          <Blog1 />
          <Blog2 />
          <Shop4 />
          <Ending/>
        
          
        </>
      } />

       {/* Route for About Us Page */}
      <Route path="/About-Us" element={
        <>
          <Header4 />
          <About1 />
          <About2 />
          <About3 />
          <Ending/>
        
          
        </>
      } />

        <Route path="/Shop" element={
        <>
          <Header2 />
          <Shop1 />
          <Shop2 />
          <Shop3 />
          <Shop4 />
          <Shop5 />
          <Ending/>
          
        </>
      } />

      {/* Route for Home Page */}
      <Route path="/" element={
        <>
          <Header />
          <Page1 />
          <Page2 />
          <Page3 />
          <Page4 />
          <Page5 />
          <Page6 />
          <Page7 />
          <Page8 />
          <Page9 />
          <Ending />
        </>
      } />
    </Routes>
  );
}

export default App;
