import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";

import Card from "../card/Card";
import LanguageScroller from "../languages/LanguageScroller";

import { type RootState } from "~/store/store";
import { languages } from "~/data/courses";

import "./Courses.css";

interface CoursesProps {
  type?: string;
}

function Courses({ type }: CoursesProps) {
  const courses = useSelector((state: RootState) => state.course.courses);

  const [selectedLanguage, setSelectedLanguage] =
    useState<string>("All Languages");

  const [sortBy, setSortBy] = useState<string>("popularity");

  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCourses = useMemo(() => {
    let updatedCourses = [...courses];

    if (searchQuery.trim()) {
      updatedCourses = updatedCourses.filter(
        (course) =>
          course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.description.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (selectedLanguage !== "All Languages") {
      updatedCourses = updatedCourses.filter(
        (course) => course.language === selectedLanguage,
      );
    }

    switch (sortBy) {
      case "popularity":
        updatedCourses.sort((a, b) => b.ratings - a.ratings);
        break;

      case "highest":
        updatedCourses.sort((a, b) => b.price - a.price);
        break;

      case "lowest":
        updatedCourses.sort((a, b) => a.price - b.price);
        break;

      case "alphabetical-asc":
        updatedCourses.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "alphabetical-desc":
        updatedCourses.sort((a, b) => b.title.localeCompare(a.title));
        break;

      default:
        break;
    }

    return updatedCourses;
  }, [courses, searchQuery, selectedLanguage, sortBy]);

  return (
    <div className="course-container">
      <img src="https://static.guvi.in/cdn-cgi/image/metadata=keep,width=1350,height=300,f=auto,fit=cover/banner/bnr_dc5168ad24be21dbcccd3299ca6ec6fe919a645b_desktop_1781162817.webp" />

      <div className="courses-header">
        <h1 className="courses-title">
          All {type === "all" ? "" : type} Courses
        </h1>

        <div className="courses-sort-container">
          <select
            className="courses-sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="popularity">Popularity</option>

            <option value="lowest">Price: Low to High</option>

            <option value="highest">Price: High to Low</option>

            <option value="alphabetical-asc">Alphabetical A-Z</option>

            <option value="alphabetical-desc">Alphabetical Z-A</option>
          </select>

          <input
            className="courses-search"
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <LanguageScroller
        languages={languages}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
      />

      <div className="courses">
        {filteredCourses.length === 0 ? (
          <p>No courses found.</p>
        ) : (
          filteredCourses.map((course) => (
            <Card key={course.id} course={course} />
          ))
        )}
      </div>
    </div>
  );
}

export default Courses;
