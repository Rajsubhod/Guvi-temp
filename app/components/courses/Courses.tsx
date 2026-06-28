import React from 'react'
import Card from '../card/Card'
import './Courses.css'

function Courses() {
  return (
    <div className="container">
      <h1>All {} Courses</h1>
      <div className="courses">
      <Card />
      <Card />
      <Card />
      <Card />
      </div>
    </div>
  )
}

export default Courses