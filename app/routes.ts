import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("courses/:type?", "routes/courses.tsx"),
    route("courses/:type?/:slug", "routes/course.tsx")
] satisfies RouteConfig;
