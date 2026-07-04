import React, { useEffect } from 'react'

import './Course.css'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '~/store/store'
import { getCourseBySlug } from '~/feature/courses/courseSlice'
import { Link } from 'react-router'
import type { Course } from '~/data/courses'

interface CourseProps {
  slug: string;
}


function Course({slug} : CourseProps) {

    const { selectedCourse } = useSelector((state: RootState) => state.course)
    const dispatch = useDispatch<AppDispatch>()
    
    useEffect(() => {
      dispatch(getCourseBySlug(slug))
    },[])

    console.log(selectedCourse)

    if(!selectedCourse) {
      return (
        <h1>Error</h1>
      )
    }

  return (
    <main className="course-info">
      <CourseHeader course={selectedCourse}/>

      
    </main>
  )
}

export default Course

const CourseHeader = ({ course }: {course : Course}) => {

  return (
    <div>
      <Link
        to="/courses"
        className=""
      >
        ← Back to courses
      </Link>
      <h1>{course.title}</h1>
    </div>
  )
}
