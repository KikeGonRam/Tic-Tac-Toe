const base = (displayName) => ({
  displayName,
  preset: 'jest-expo',
  testMatch: [`<rootDir>/tests/${displayName}/**/*.test.{ts,tsx}`],
  moduleNameMapper: { '^@/assets/(.*)$': '<rootDir>/assets/$1', '^@/(.*)$': '<rootDir>/src/$1' },
});

module.exports = {
  projects: [
    base('UT'), // reglas del juego y hooks
    // Sala y database.rules.json contra el emulador de Firebase: npm run test:reglas
    { ...base('SIT'), testEnvironment: 'node' },
    base('UAT'), // recorridos en las pantallas
  ],
};
