import React from 'react'
import Courses from '~/components/courses/Courses'
import type { Route } from './+types/courses';

export async function loader(params: Route.LoaderArgs) {
  // return { type: params.params.type };
}
function courses({
  params,
}: Route.ComponentProps) {
  const type = params?.type ?? "all";

  console.log("route type:", type);

  return <Courses type={type} />;
}

export default courses