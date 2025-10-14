export const API_CONFIG = {
  BASE_URL: 'https://medexa-api-ayexf7gsf7dncsdy.centralus-01.azurewebsites.net',
  ENDPOINTS: {
    LOGIN: '/api/login/authentication',
    HOSPITALS: '/api/hospitals',
    SPECIALTIES: '/api/specialties',
    DOCTORS: '/api/doctors',
    PERSONS: '/api/persons',
  },
  TIMEOUT: 30000,
} as const;
