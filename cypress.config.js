import { defineConfig } from 'cypress';

export default defineConfig({
  video: true,
  defaultCommandTimeout: 60000,
  requestTimeout: 60000,
  responseTimeout: 60000,
  e2e: {
    baseUrl: 'https://comp229-taskflow.onrender.com',
    supportFile: false,
    specPattern: 'cypress/e2e/**/*.cy.js',
    pageLoadTimeout: 120000
  }
});
