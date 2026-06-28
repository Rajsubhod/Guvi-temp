import React, { useEffect } from 'react'

import './Course.css'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '~/store/store'
import { getCourseBySlug } from '~/feature/courses/courseSlice'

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
    <div>Course</div>
  )
}

export default Course