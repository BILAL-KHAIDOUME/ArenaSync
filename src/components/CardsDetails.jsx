import { useParams } from "react-router-dom";
import { tournamentData } from "../data/tournamentDB";

function CardsDetails(){

  const { id } = useParams();
  const tournament = tournamentData[id];

  return(
    <div className="p-6">
      <h1>{tournament.title}</h1>
      <p>{tournament.location}</p>
      <p>{tournament.date}</p>
    </div>
  );
}

export default CardsDetails;