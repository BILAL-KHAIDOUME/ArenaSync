let tournaments = [
        {
          id: 1,
          title: "Champions Cup",
          sport: "Football",
          status: "Upcoming",
          participants: [
            { id: 1, name: "Team Alpha" },
            { id: 2, name: "Team Beta" }
          ]
        },
        {
          id: 2,
          title: "Street Ball League",
          sport: "Basketball",
          status: "Ongoing",
          participants: [
            { id: 1, name: "Hoopers" },
            { id: 2, name: "Sky Dunkers" }
          ]
        },
        {
          id: 3,
          title: "Winter Smash",
          sport: "Tennis",
          status: "Completed",
          participants: [
            { id: 1, name: "Player One" },
            { id: 2, name: "Player Two" }
          ]
        }
      ] ;

 function List(){    
return(

  <h1>{tournaments[0].title}</h1>
);
 
      

}export default List

 
 
    


 