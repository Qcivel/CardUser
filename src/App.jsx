import './App.css'
import Card from './Card.jsx';
import Like from './Like.jsx'
import { useState } from 'react';

function App() {
   const [search, setSearch] = useState("")
   
   
   const USER = [
      {
         image:"https://picsum.photos/200/300", 
         pseudo:"Rackham", 
         email:"Rackham.LeRouge@gmail.com",
         description:"Pirate légendaire"
      },
      {
         image:"https://picsum.photos/200/300", 
         pseudo:"bob", 
         email:"bob@gmail.com",
         description:"Codeur légendaire"
      },
      {
         image:"https://picsum.photos/200/300", 
         pseudo:"Jack", 
         email:"Jack.@gmail.com",
         description:"Buveur légendaire"
      }
   ]
   const USER_LIST = USER.filter(element=>{
      if(!element.pseudo.includes(search) ){
         return false
      }else{
         return true
      }
   })
  
  return <>
    <h1>Liste des Utilisateurs</h1>
    {/* <Card image={User.image} pseudo={User.pseudo} email={User.email} description={User.description}/>
    <Card image={User1.image} pseudo={User1.pseudo} email={User1.email} description={User1.description}/>
    <Card image={User2.image} pseudo={User2.pseudo} email={User2.email} description={User2.description}/> */}
   {USER_LIST.map(list=>(
      <>
      <Card key={USER.indexOf(list)} image={list.image} pseudo={list.pseudo} email={list.email} description={list.description} onMouseLeave={event=>handleMouseOver(event,className)} onMouseOver={event=>handleMouseLeave(event,className)} />
      <Like/>
     </>
   ))}
   <input type="text" onChange={(event)=>setSearch(event.target.value)} />
  </>
}

export default App
