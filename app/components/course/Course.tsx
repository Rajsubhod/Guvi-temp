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
      <CourseNav course={selectedCourse} />
      <CourseAbout course={selectedCourse} />
      <CourseTopic course={selectedCourse} />
      {/* <CourseCertificate course={selectedCourse}/> */}
      {/* <CourseBenefits course={selectedCourse}/> */}
      {/* <CourseRequirements course={selectedCourse}/> */}
      {/* <CourseTestimonials course={selectedCourse}/> */}
      {/* <CourseBonus course={selectedCourse}/> */}
      {/* <COurseFAQ course={selectedCourse}/> */}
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
          <div>{course.enrolled} enrolled in this course</div>
        </form>
      </div>
    </div>
  );
};

const CourseNav = ({ course }: { course: Course }) => {
  return <div className="course-info-nav">NAV</div>;
};

const CourseAbout = ({ course }: { course: Course }) => {
  return (
    <div className="course-info-about">
      <h2>{course.title} Overview</h2>
      <p>{course.overwiew}</p>
    </div>
  );
};

const CourseTopic = ({ course }: { course: Course }) => {
  const syllabus = course.syllabus as Record<string, string[]>;
  const [openLevel, setOpenLevel] = React.useState<string | null>(null);

  const toggle = (level: string) => {
    setOpenLevel((prev) => (prev === level ? null : level));
  };

  return (
    <div className="course-info-topic">
      <h2>{course.title} Course Topics You will Learn</h2>
      <div className="course-info-topic-container">
        {Object.entries(syllabus).map(([level, topics]) => {
          const isOpen = openLevel === level;
          return (
            <div
              key={level}
              className={`course-info-topic-level ${isOpen ? "open" : ""}`}
            >
              <h3 onClick={() => toggle(level)}>
                <span>{level}</span>
                <span className="chev">▾</span>
              </h3>
              <ul className={`course-info-topic-list ${isOpen ? "open" : ""}`}>
                {topics && topics.length > 0 ? (
                  topics.map((topic, index) => <li key={index}>{topic}</li>)
                ) : (
                  <li>No topics listed.</li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};