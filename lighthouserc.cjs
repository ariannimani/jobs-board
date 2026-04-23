module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npx nuxi preview --port 4173',
      startServerReadyPattern: 'Listening on',
      startServerReadyTimeout: 30000,
      url: [
        'http://localhost:4173/en',
        'http://localhost:4173/en/jobs',
        'http://localhost:4173/en/jobs/senior-frontend-engineer-techvista',
      ],
      numberOfRuns: 3,
      settings: {
        preset: 'desktop',
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.99 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 1 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: './lighthouse-reports',
    },
  },
}
