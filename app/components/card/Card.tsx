import React from 'react'
import { NavLink } from 'react-router'

import './Card.css'

function Card() {
  return (
    <NavLink to="#" className="card">
        <div className="card-header">
            <span>BEGINNER</span>
            <span>10 hourse</span>
        </div>
        <h2> Java Full Stack</h2>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odit magni eligendi, voluptatibus iusto itaque delectus ipsum alias quas culpa facere quod sapiente maiores a fuga repellendus numquam praesentium soluta nam?</p>
        <div className="card-footer">
            <span>$50</span>
        </div>
    </NavLink>
  )
}

export default Card