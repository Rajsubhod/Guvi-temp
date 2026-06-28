import React from 'react'
import Card from '../card/Card'
import './Courses.css'
import { useSelector } from 'react-redux'
import { type RootState } from '~/store/store'

interface CoursesProps {
  type?: string;
}

function Courses({ type }: CoursesProps) {
  const courses = useSelector((state: RootState) => state.course.courses)

  return (
    <div className="course-container">
      <h1 className="courses-title">All {type === "all" ? "": type} Courses</h1>
      <div className="courses">
        {courses.length === 0 ? (
          <p>No courses available yet.</p>
        ) : (
          courses.map((course) => <Card key={course.id} course={course} />)
        )}
      </div>
    </div>
  )
}

export default Courses