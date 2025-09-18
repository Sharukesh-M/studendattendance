import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import attendanceSlice from './attendanceSlice'
import notificationSlice from './notificationSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    attendance: attendanceSlice,
    notifications: notificationSlice,
  },
})

export default store