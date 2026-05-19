import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import ContactInfo from "./components/ContactInfo";
import AnyQuestions from "./components/AnyQuestions";
import Footer from "./components/Footer";

// import Sections from "./pages/Sections"

import Events from "./pages/Events";
import Events2 from "./pages/Events2";
import Events3 from "./pages/Events3";
import Events4 from "./pages/Events4";
import Events5 from "./pages/Events5";
import Events6 from "./pages/Events6";
import Events7 from "./pages/Events7";
import Events8 from "./pages/Events8";
import Events9 from "./pages/Events9";
import Events10 from "./pages/Events10";
import Courses from "./pages/Courses";
import Main from "./pages/Main";
import Sections from "./pages/Sections";
import Popka1 from "./pages/popka1";
import Popka2 from "./pages/popka2";
import Popka3 from "./pages/popka3";
import Popka4 from "./pages/popka4";
import Popka5 from "./pages/popka5";
import Popka6 from "./pages/popka6";
import Popka7 from "./pages/popka7";
import Popka8 from "./pages/popka8";
import Popka9 from "./pages/popka9";

const App = () => {
  return (
   <>
    <BrowserRouter>

      <Header />

      <Routes>

      
            <Route path="/" element={<Main/>}/>
            <Route path="/about_us" element={<Sections/>}/>

             <Route path="/courses" element={<Courses />}/>
             <Route path="/cody_fisher1" element={<Popka1/>}/>
    <Route path="/cody_fisher2" element={<Popka2/>}/>
    <Route path="/cody_fisher3" element={<Popka3/>}/>
      <Route path="/cody_fisher4" element={<Popka4/>}/>
         <Route path="/cody_fisher5" element={<Popka5/>}/>
          <Route path="/cody_fisher6" element={<Popka6/>}/>
            <Route path="/cody_fisher7" element={<Popka7/>}/>
            <Route path="/cody_fisher8" element={<Popka8/>}/>
            <Route path="/cody_fisher9" element={<Popka9/>}/>
            

          
          
        

        {/* <Route path="/events" element={<Events />} /> */}
        {/* <Route path="/events2" element={<Events2 />} />
        <Route path="/events3" element={<Events3 />} />
        <Route path="/events4" element={<Events4 />} />
        <Route path="/events5" element={<Events5 />} />
        <Route path="/events6" element={<Events6 />} />
        <Route path="/events7" element={<Events7 />} />
        <Route path="/events8" element={<Events8 />} />
        <Route path="/events9" element={<Events9 />} />
        <Route path="/events10" element={<Events10 />} /> */}

      </Routes>


         {/* <ContactInfo />
         <AnyQuestions />  */}

      {/* <Footer /> */}

    </BrowserRouter>
   
   
   </>
  );
};

export default App;