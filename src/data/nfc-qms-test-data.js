module.exports = {
  urls: {
    login: 'https://nfc-qms.example.com',
    dashboard: 'https://nfc-qms.example.com/dashboard',
    internalQualityValidation: 'https://nfc-qms.example.com/dashboard/internal-quality-validation'
  },
  urlPatterns: {
    login: /nfc-qms\.example\.com\/?$/,
    dashboard: /\/dashboard$/,
    internalQualityValidation: /\/dashboard\/internal-quality-validation/,
    auditLog: /\/dashboard\/audit-log/
  },
  users: {
    systemAdmin: {
      username: 'admin@nfc.com',
      password: 'Admin@123',
      role: 'System Administrator'
    },
    teacher: {
      username: 'teacher@nfc.com',
      password: 'Teacher@123',
      role: 'Teacher'
    },
    principal: {
      username: 'principal@nfc.com',
      password: 'Principal@123',
      role: 'Principal'
    }
  },
  preschoolCentres: {
    sunshinePlayhouse: 'Sunshine Playhouse (C1)',
    meadowKids: 'Meadow Kids (C2 - Commendation)',
    littleStars: 'Little Stars Centre (C3)',
    testCentre: 'Test Centre',
    oldCentre: 'Old Centre',
    newCentre: 'New Centre'
  },
  validators: {
    priyaNair: 'Priya Nair (V1)',
    jamesTan: 'James Tan (V2 - EP type)',
    sarahLim: 'Sarah Lim (V3)',
    testValidator: 'Test Validator',
    oldValidator: 'Old Validator',
    newValidator: 'New Validator'
  },
  visitTypes: {
    certification: 'Certification',
    followUp: 'Follow-up',
    surveillance: 'Surveillance'
  },
  visitStatus: {
    scheduled: 'Scheduled',
    cancelled: 'Cancelled',
    completed: 'Completed',
    draft: 'Draft'
  },
  messages: {
    loginSuccess: 'dashboard page loads',
    visitScheduledSuccess: 'Visit scheduled successfully',
    visitCancelledSuccess: 'Visit cancelled successfully',
    accessDenied: 'Access Denied: Insufficient Privileges',
    workloadWarning: /Warning: Assigning this validator will (reach|exceed) their annual workload limit/,
    daysLimitWarning: /Warning: Assigning this validator will exceed their annual validation days limit/,
    epAdvisory: /Advisory: EP validator is being assigned to a Commendation-level centre/,
    preschoolRequired: 'Preschool Centre is required',
    visitDateRequired: 'Visit Date is required',
    validatorRequired: 'Assigned Validator is required'
  },
  navigationPaths: {
    dashboardToIQV: 'Dashboard > Internal Quality Validation',
    dashboardToAuditLog: 'Dashboard > Audit Log'
  },
  buttons: {
    login: 'Login',
    scheduleNewVisit: 'Schedule New Visit',
    save: 'Save',
    scheduleVisit: 'Schedule Visit',
    cancelVisit: 'Cancel Visit',
    edit: 'Edit',
    viewVisits: 'View Visits',
    manageVisits: 'Manage Visits'
  }
};