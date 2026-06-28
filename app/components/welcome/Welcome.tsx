import React from 'react'
import { Link } from 'react-router'

import './Welcome.css'

function Welcome() {
  return (
    <main className='welcome-page'>
      <h1 className="welcome-title">
        Learn to build, one course at a time.
      </h1>
      <p>
        Master modern web development with hands-on courses taught by industry experts. Start your learning journey today.
      </p>
      <Link
        to="/courses"
        className="browse-courses-button"
      >
        Browse courses
      </Link>
    </main>
  )
}

export default Welcome