import { useState } from "react";
import "./Like.css"



function Like (onClick){
    const [like, setLike] = useState(42)

    function handelClick(event){
        event.target.classList.toggle("like")
        if(event.target.classList.contains("like")){
            setLike(like+1)
        }else{
            setLike(like-1)
     }
}
    return <>
    <div>
        <div className="rond" onClick={event=>handelClick(event)} >
         <p>{like}: like</p>  
        </div>
    </div>
    </>
}

export default Like