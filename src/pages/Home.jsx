// import { tournamentData } from "../data/tournamentDB";
import TournamentCard from "../components/TournamentCard";
import {Link } from 'react-router-dom';



function Home({ tournaments, search }) {



const filtered = tournaments.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    
    return matchSearch 
  });
  
    return(
      
      <div className="p-6">

      {filtered.length > 0 ? (

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {filtered.map((tournament) => (
        

            <Link key={tournament.id} to={`/tournament/${tournament.id}`}>
            <TournamentCard tournament={tournament} />
          </Link>
          
        ))}

      </div>
      ) : (
        <p className="text-gray-400 text-center mt-12">No tournaments found.</p>
      )}
    </div>
      

      


    );
}
export default Home