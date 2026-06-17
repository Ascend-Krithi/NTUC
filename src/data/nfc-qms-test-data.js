module.exports = {
  urls: {
    qmsLogin: 'https://nfc-qms.example.com',
    internalQualityValidation: 'https://nfc-qms.example.com/internal-quality-validation'
  },
  credentials: {
    systemAdmin: {
      username: 'admin@nfc.com',
      password: 'Admin@123'
    }
  },
  centres: {
    sunshinePlayhouse: 'Sunshine Playhouse (Certification)',
    meadowKids: 'Meadow Kids (Commendation)'
  },
  visitTypes: {
    certification: 'Certification',
    commendation: 'Commendation'
  },
  validators: {
    priyaNair: 'Priya Nair (CQM)',
    jamesTan: 'James Tan (EP)'
  },
  dates: {
    invalidDate: '31-Feb-2025',
    restrictedDate: '25-Dec-2025',
    validDate1: '15-Jun-2025',
    validDate2: '20-Jun-2025',
    validDate3: '25-Jun-2025',
    validDate4: '30-Jun-2025',
    validDate5: '05-Jul-2025'
  },
  times: {
    startTime: '09:00 AM',
    endTime: '12:00 PM',
    endTime5PM: '05:00 PM'
  },
  errors: {
    invalidDate: 'Invalid date. Please enter a valid calendar date.',
    restrictedDate: 'Selected date falls in a closed/restricted scheduling period. Please select another date.'
  },
  warnings: {
    workloadLimitReached: 'Warning: Assigning this validator will reach their annual workload limit',
    workloadLimitExceeded: 'Warning: Assigning this validator will exceed their annual validation days limit',
    epValidatorAdvisory: 'Advisory: EP-level validator is being assigned to a Commendation-level centre. Please ensure validator has appropriate experience and support.'
  },
  statuses: {
    scheduled: 'Scheduled',
    cancelled: 'Cancelled'
  },
  searchTerms: {
    sunshinePlayhouse: 'Sunshine Playhouse'
  }
};