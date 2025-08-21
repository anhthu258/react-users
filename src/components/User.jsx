/* export default function User({name, mail, image, title, id}) {
console.log("enkeltvis probs:", name, mail, image, title, id)
    return (
        <div className="user-card" id={id}>
            <img src={image}/>
            <h2>{name}</h2>
            <p>Mail: {mail}</p>
            <p>{title}</p>
        </div>
    );
}  */  

/* export default function User(probs) {
console.log("Probs-objekt:", probs)
    return (
        <div className="user-card" id={probs.id}>
            <img src={probs.image}/>
            <h2>{probs.name}</h2>
            <p>Mail: {probs.mail}</p>
            <p>{probs.title}</p>
        </div>
    );
}   */ 
import { useState, useEffect } from "react";

export default function User({user}) {
  const {id, image, name, mail, title} = user
    console.log("User-objekt:", user);
    const [likes, setLikes] = useState(0);
    const [showDetails, setShowDetails] = useState(true);

    useEffect(() => {
      if (likes === 10) alert("Du har nået 10 likes!");
    }, [likes]);


    return (
        <div className="user-card" id={id}>
            <img src = {image}/>
            <h2>{name}</h2>
            <p>Mail: {mail}</p>
            <p>{title}</p>
            <div className="likes">
              <button onClick={() => setLikes(likes + 1)}>
                <p>Likes: {likes}</p>
              </button>
              <button onClick={() => setLikes(0)}>Reset likes</button>
            </div>
            {showDetails && (
              <div className="details">
                <p>Id: {id}</p>
                <p>Title: {title}</p>
              </div>
            )}
            <button onClick={() => setShowDetails(!showDetails)}>{showDetails ? "Skjul" : "Vis"} detaljer</button>
        </div>
    );
}  