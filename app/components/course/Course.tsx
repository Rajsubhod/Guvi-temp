import React, { useEffect } from 'react'

import './Course.css'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '~/store/store'
import { getCourseBySlug } from '~/feature/courses/courseSlice'
import { Link } from 'react-router'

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

  return (
    <main className="course-info">
      <Link
        to="/courses"
        className=""
      >
        ← Back to courses
      </Link>

      <header className="course-info-header">
        <div className="">
          <span>{selectedCourse?.level}</span>
          <span>•</span>
          <span>{selectedCourse?.duration}</span>
          <span>•</span>
          <span>{selectedCourse?.price}</span>
        </div>
        <h1 className="">{selectedCourse?.title}</h1>
        <p className="">
          {selectedCourse?.description}
        </p>
      </header>

      <section className="course-info-body">
        <h2 className="">
          Instructor
        </h2>
        <p className="">{selectedCourse?.instructor.name}</p>
        <p className="">
          {selectedCourse?.instructor.bio}
        </p>
      </section>

      <section className="course-info-footer">
        <h2 className="">Syllabus</h2>
        <ol className="">
          {selectedCourse?.syllabus.map((lesson, i) => (
            <li
              key={i}
              className=""
            >
              <span className="">{i + 1}.</span>
              {lesson}
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}

export default Course