const { defineConfig } = require('cypress');

module.exports = defineConfig({
  video: true,
  e2e: {
    baseUrl: 'https://comp229-taskflow.onrender.com',
    supportFile: false
  }
});
