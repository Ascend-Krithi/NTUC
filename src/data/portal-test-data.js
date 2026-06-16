module.exports = {
  urls: {
    portal: 'https://portal.example.com',
    login: 'https://portal.example.com/login',
    dashboard: 'https://portal.example.com/dashboard',
    classList: 'https://portal.example.com/class-list'
  },
  urlPatterns: {
    dashboard: /\/dashboard/,
    classList: /\/class-list/
  },
  credentials: {
    teacher: {
      username: 'teacher@example.com',
      password: 'Teacher@123'
    }
  },
  children: {
    johnDoe: 'John Doe',
    janeSmith: 'Jane Smith'
  },
  attendanceStatus: {
    present: 'Present',
    absent: 'Absent'
  },
  notifications: {
    parentEmail: 'parent@example.com',
    parentDeviceToken: 'test_device_token_123',
    parentDeviceToken456: 'test_device_token_456',
    invalidEmail: 'invalid@email'
  },
  errors: {
    noChildSelected: 'Please select a child before marking attendance',
    notificationFailed: 'Attendance marked successfully but notification delivery failed. Please verify parent contact information.'
  },
  dateFormat: 'YYYY-MM-DD HH:MM:SS',
  testDates: {
    day1: '2024-01-15',
    day2: '2024-01-16',
    day3: '2024-01-17'
  },
  dbQueries: {
    getAttendanceByChild: (childId) => `SELECT * FROM attendance WHERE child_id='${childId}' AND date=CURRENT_DATE`,
    getAttendanceByChildAndDate: (childId, date) => `SELECT * FROM attendance WHERE child_id='${childId}' AND date='${date}'`,
    getRecentAttendanceCount: () => `SELECT COUNT(*) FROM attendance WHERE date=CURRENT_DATE AND time > (current_time - 1 minute)`,
    getAttendanceHistory: (childId, startDate, endDate) => `SELECT date, status FROM attendance WHERE child_id='${childId}' AND date BETWEEN '${startDate}' AND '${endDate}' ORDER BY date`,
    getLatestAttendance: (childId) => `SELECT * FROM attendance WHERE child_id='${childId}' AND date=CURRENT_DATE ORDER BY timestamp DESC LIMIT 1`
  }
};