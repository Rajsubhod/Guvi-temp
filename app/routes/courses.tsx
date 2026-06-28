import React from 'react'
import Courses from '~/components/courses/Courses'
import type { Route } from './+types/courses';

export async function loader(params: Route.LoaderArgs) {
  // return { type: params.params.type };
}
function courses({
  params,
}: Route.ComponentProps) {
  const { type } = params;

  return type ? (
    <div className="course-type">Course type: {type}</div>
  ) : (
    <Courses />
  );
}

export default courses