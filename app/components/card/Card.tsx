import React from 'react'
import { NavLink } from 'react-router'
import type { Course } from '~/data/courses'

import './Card.css'

function Card({ course } : { course: Course }) {
  return (
    <NavLink to={course.slug} className="card">
      {course.image && (
        <img src={course.image} alt={course.title} className="card-image" />
      )}
      <div className="card-header">
        <span>{course.level}</span>
        <span>{course.duration}</span>
      </div>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <div className="card-footer">
        <span>{course.price}</span>
        {/* <span>{course.instructor.name}</span> */}
      </div>
    </NavLink>
  )
}

export default Card