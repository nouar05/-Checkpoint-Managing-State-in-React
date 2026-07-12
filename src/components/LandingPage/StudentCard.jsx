import React from 'react'
import "./StudentCard.css"

export function StudentCard({name= 'Nouar', familyName='KEBBAS', city='Batna',}) {
  return (
    <div> StudentCard
        <h2 className="name">Name: {name}</h2>
        <h2 class='family-name'>Family Name: {familyName}</h2>
        <h2> City: {city}</h2>
    </div>
  )
}

