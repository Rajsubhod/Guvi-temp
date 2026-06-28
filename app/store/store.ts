import { configureStore } from "@reduxjs/toolkit";
import courseReducer from '../feature/courses/courseSlice'

const store =  configureStore({
    reducer: {
        course: courseReducer
    },
})

export default store;

// export type RootState = ReturnType<typeof store.getState>

// export type AppDispatch = typeof store.dispatch