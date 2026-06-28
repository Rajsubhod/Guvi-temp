import React from 'react'
import type { Route } from './+types/course'
import Course from '~/components/course/Course'

export async function loader(params: Route.LoaderArgs) {
  // return { type: params.params.type };
}

function course({ params } : Route.ComponentProps ) {

    const slug = params.slug;

  return (
    <Course slug={slug}/>
  )
}

export default course