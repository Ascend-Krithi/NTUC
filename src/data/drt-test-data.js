const drtTestData = {
  urls: {
    home: 'https://yellow-mushroom-0bbe5cc0f.6.azurestaticapps.net/',
    createCoreAsk: 'https://yellow-mushroom-0bbe5cc0f.6.azurestaticapps.net/experience-studio/create'
  },
  urlPatterns: {
    home: /yellow-mushroom-0bbe5cc0f\.6\.azurestaticapps\.net\/?$/,
    createCoreAsk: /experience-studio\/create/
  },
  dppGroupOptions: [
    'ASG - Communications/Content Management',
    'ASG - TT member',
    'ASG - Group support',
    'Audit - General',
    'Audit - Banking',
    'Audit - SAT',
    'Audit - Public Sector',
    'Audit - PSG',
    'Audit - GAMG',
    'Audit - Group support',
    'IIG - Inquiry focused',
    'IIG - Group support',
    'NB - RCCG - Root Cause Analysis',
    'NB - RCCG - Other',
    'NB - SOQC - US',
    'NB - SOQM - Global',
    'NB - National Business Other'
  ],
  dppGroupCategories: {
    ASG: 3,
    Audit: 6,
    IIG: 2,
    NB: 6
  },
  reasonForDppNeed: [
    'Addition',
    'Replacement',
    'Succession'
  ],
  levelNeeded: [
    'Executive Director',
    'Sr. Director',
    'Director',
    'Associate Director',
    'Sr. Manager',
    'Manager',
    'Sr. Associate',
    'Associate'
  ],
  rolePostingOptions: [
    'Internal (within KPMG)',
    'External (outside KPMG)',
    'Both (internal and external)',
    'N/A (determined to be only a transitional core role recruited through BU)'
  ],
  expectedCounts: {
    dppGroupOptions: 17,
    reasonForDppNeed: 3,
    rolePostingOptions: 4
  }
};

module.exports = drtTestData;