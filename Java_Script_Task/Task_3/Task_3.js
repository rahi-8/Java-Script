import { person_bio } from "./Task_3_bio.js";
document.getElementById("bio").innerHTML=`

        <div style="text-align:center;">
            <img src="${person_bio.image}" style="width: 100px; height:100px; ">
            <h2>${person_bio.name} </h2>
        </div>

        <h3>Early_Life:</h3>
        <p>${person_bio.Early_Life}</p>

        <h3>Career: </h3>
        <p>${person_bio.Career} </p>

        <h3>Achievements: </h3>
        <p>${person_bio.Achievements}</p>

        <h3>Citation: </h3>
        <p>${person_bio.Citation[0].Khabib} </p>
        <p>${person_bio.Citation[1].Khabib_Undefeated} </p>
        <p>${person_bio.Citation[2].Khabib_Award} </p>
        `;