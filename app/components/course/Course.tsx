import React, { useEffect } from "react";

import "./Course.css";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "~/store/store";
import { getCourseBySlug } from "~/feature/courses/courseSlice";
import { Link } from "react-router";
import type { Course } from "~/data/courses";

interface CourseProps {
  slug: string;
}

function Course({ slug }: CourseProps) {
  const { selectedCourse } = useSelector((state: RootState) => state.course);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getCourseBySlug(slug));
  }, []);

  console.log(selectedCourse);

  if (!selectedCourse) {
    return <h1>Error</h1>;
  }

  return (
    <main className="course-info">
      <CourseForm course={selectedCourse} />
      <CourseHeaderContent course={selectedCourse} />
      {/* <CourseNav course={course}/> */}
      {/* <CourseAbout course={course}/> */}
      {/* <CourseTopic course={course}/> */}
      {/* <CourseCertificate course={course}/> */}
      {/* <CourseBenefits course={course}/> */}
      {/* <CourseRequirements course={course}/> */}
      {/* <CourseTestimonials course={course}/> */}
      {/* <CourseBonus course={course}/> */}
      {/* <COurseFAQ course={course}/> */}
    </main>
  );
}

export default Course;

const CourseHeaderContent = ({ course }: { course: Course }) => {
  return (
    <div className="course-info-header">
      <div className="course-info-header-main">
        {/* <Breadcrumbs course={course}/> */}
        <h1>{course.title}</h1>
        <h3>Accelerate Your Career</h3>
        <p className="course-info-header-des">{course.description}</p>

        {course.price === 0 ? (
          <>
            <h3>Learn for FREE,</h3>
            <h4>Pay for Certificate Later</h4>
          </>
        ) : (
          <>
            <h3>Buy this Course @</h3>
            <h2>₹{course.price}</h2>
          </>
        )}

        <div className="course-info-s">
          <div className="course-info-s-content">
            <h4>{course.modules} Modules</h4>
            <p>with Certification</p>
          </div>
          <div className="course-info-s-divider"></div>
          <div className="course-info-s-content">
            <h4>{course.duration} Hours</h4>
            <p>of Recorded Content</p>
          </div>
          <div className="course-info-s-divider"></div>
          <div className="course-info-s-content">
            <h4>{course.ratings} Ratings</h4>
            <p>by {course.ratedBy} Learners</p>
          </div>
          <div className="course-info-s-divider"></div>
          <div className="course-info-s-content">
            <h4>{course.language}</h4>
            <p>Language</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const CourseForm = ({ course }: { course: Course }) => {
  return (
    <div className="course-info-form">
      <div className="course-info-form-container">
        {course.price === 0 ? (
          <h3>Learn this course for FREE!</h3>
        ) : (
          <h3>Get this Course @ ₹{course.price}</h3>
        )}
        <form>
          <span className="course-info-form-label">Email</span>
          <input
            className="course-info-form-input"
            type="email"
            placeholder="Enter your Email"
            required
          />
          <span className="course-info-form-label">Phone Number</span>
          <input
            className="course-info-form-input"
            type="tel"
            placeholder="Enter your Phone Number"
            required
          />
          <span className="course-info-form-label">Password</span>
          <input
            className="course-info-form-input"
            type="password"
            placeholder="Enter your Password"
            required
          />
          <button className="course-info-form-btn" type="submit">
            Enroll Now
          </button>
          <div>
            {course.enrolled} enrolled in this course
          </div>
        </form>
      </div>
    </div>
  );
};
