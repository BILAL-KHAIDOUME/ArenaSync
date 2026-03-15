import Header from "./components/Header";
// import ParticipantRow from "./components/ParticipantRow";
// import { tournamentData } from "./data/TournamentDB";
// import TournamentCard from "./components/TournamentCard";
import {  Routes, Route } from 'react-router-dom';
// import CardsDetails from "./components/cardsDetails";
// import CardsDetails from "./components/CardsDetails";
// import Footer from "./components/Footer";
import Home from "./pages/Home";
import CardsDetails from "./components/CardsDetails";
import { useState } from "react";
import { tournamentData } from "./data/tournamentDB"


function App(){
  const [search, setSearch] = useState("");
  const [tournaments] = useState(tournamentData);
  
  return(
    <>

    

        <Header search={search} setSearch={setSearch}/>
      

        <Routes>
        <Route path="/" element={<Home tournaments={tournaments} search={search}/>} />
        {/* <Route path="/card" element={<Home />} /> */}
        <Route path="/tournament/:id" element={<CardsDetails tournaments={tournaments}/>} />
      </Routes>
    
    
   


  
  
    
    </>
    
    
  );

}
export default App