import { defineConfig } from 'cypress';

export default defineConfig({
  video: true,
  e2e: {
    baseUrl: 'https://comp229-taskflow.onrender.com',
    supportFile: false,
    specPattern: 'cypress/e2e/**/*.cy.js',
    pageLoadTimeout: 120000
  }
});
