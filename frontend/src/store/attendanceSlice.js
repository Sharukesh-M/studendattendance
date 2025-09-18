import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  attendanceData: [],
  isLoading: false,
  error: null
}

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    fetchAttendanceStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    fetchAttendanceSuccess: (state, action) => {
      state.isLoading = false
      state.attendanceData = action.payload
      state.error = null
    },
    fetchAttendanceFailure: (state, action) => {
      state.isLoading = false
      state.error = action.payload
    }
  }
})

export const { fetchAttendanceStart, fetchAttendanceSuccess, fetchAttendanceFailure } = attendanceSlice.actions
export default attendanceSlice.reducer