import React from 'react'
import { Link } from 'react-router'

import './Welcome.css'

function Welcome() {
  return (
    <main>
      <h1>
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