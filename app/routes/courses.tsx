import React from 'react'
import { redirect } from 'react-router'
import Courses from '~/components/courses/Courses'
import type { Route } from './+types/courses';

export async function loader({ params }: Route.LoaderArgs) {
  if (!params.type) {
    throw redirect('/courses/all')
  }

  return null
}

function courses({
  params,
}: Route.ComponentProps) {
  const type = params?.type ?? 'all'

  return <Courses type={type} />
}

export default courses