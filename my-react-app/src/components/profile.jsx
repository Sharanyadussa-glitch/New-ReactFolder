import Pictures from "../../pictures/pic2.png";
function Profile(){


return(
        <div className="Profile"> 
        <img src={Pictures} alt="Pictures" className="profilepic"/>
        <h2>{Name}</h2>
        <h4>https://github.com/Sharanyadussa-glitch/typing-game-starter-master</h4>
        <h4>Techusedisvscode</h4>
        <p className="description">Head-Phones. Head-Phones was a group project where we built a website about headphones. My role was to build the home page and make sure it fit with the pages my teammates were working on. A challenge was keeping the design consistent while everyone worked on different parts of the site. By sharing updates and asking for feedback, I learned how to collaborate and make design decisions as a team.</p>

        </div>
    )


}


export default Profile;