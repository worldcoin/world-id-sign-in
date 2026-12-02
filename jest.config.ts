import nextJest from "next/jest.js";
import type { Config } from "jest";

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: "./",
});

const customJestConfig: Config = {
  moduleDirectories: ["node_modules", "<rootDir>"],
  modulePathIgnorePatterns: ["<rootDir>/.next/"],
  testEnvironment: "node",
  setupFiles: ["./jest.setup.ts"],
  globalSetup: "./tests/setupEnv.ts",
  automock: false,
  resetMocks: false,
};

const config = createJestConfig(customJestConfig);

export default config;
