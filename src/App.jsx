import Header from "./components/Header";
// import ParticipantRow from "./components/ParticipantRow";
// import { tournamentData } from "./data/TournamentDB";
// import TournamentCard from "./components/TournamentCard";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import CardsDetails from "./components/cardsDetails";
// import CardsDetails from "./components/CardsDetails";
// import Footer from "./components/Footer";
import Home from "./pages/Home";
import CardsDetails from "./components/cardsDetails";


function App(){
  
  return(
    <>

    <BrowserRouter>

        <Header/>
      

        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/card" element={<Home />} />
        <Route path="/tournament/:id" element={<CardsDetails />} />
      </Routes>
    
    </BrowserRouter>
   


  
  
    
    </>
    
    
  );

}
export default App