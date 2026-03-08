import Header from "./components/header";
import ParticipantRow from "./components/ParticipantRow";
import { tournamentData } from "./data/tournamentDB";
import TournamentCard from "./components/TournamentCard";

function App(){
  
  return(
    <>
    <Header/>
    <div className="p-6">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {tournamentData.map((tournament, index) => (
          <TournamentCard
            key={index}
            tournament={tournament}
          />
        ))}

      </div>

    </div>
    
    </>
    
    
  );

}
export default App