import './Card.css'

function Card({image, pseudo, email, description, onMouseLeave, onMouseOver }){
    function handleMouseOver(event,className){
        event.target.classList.add(className)
    }
    function handleMouseLeave(event,className){
        event.target.classList.remove(className)
    }
    return <article className='card' onMouseOver={event=>handleMouseOver(event,"border")}
        onMouseLeave={event=>handleMouseLeave(event,"border")}>
        <img src={image} alt="image" onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()} />
        <h2 onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>{pseudo}</h2>
        <h3 onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>{email}</h3>
        <p onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>{description}</p>
    </article>
}

export default  Card