import { tournamentData } from "../data/tournamentDB";
import TournamentCard from "../components/TournamentCard";
import {Link } from 'react-router-dom';
import CardsDetails from "../components/cardsDetails";

function Home() {
    return(
      

        <div className="p-6">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {tournamentData.map((tournament, index) => (
        

            <Link key={index} to={`/tournament/${tournament.id}`}>
            <TournamentCard tournament={tournament} />
          </Link>
          
        ))}

      </div>

    </div>

      


    );
}
export default Home