#!/usr/bin/env node
/**
 * Runs every headless test suite in tests/*_test.js and exits non-zero if any suite fails.
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const testsDir = path.join(__dirname, '..', 'tests');
const testFiles = fs
  .readdirSync(testsDir)
  .filter((name) => name.endsWith('_test.js'))
  .sort();

if (testFiles.length === 0) {
  console.error('No test files found in tests/');
  process.exit(1);
}

let passedSuites = 0;
const failedSuites = [];

for (const file of testFiles) {
  const fullPath = path.join(testsDir, file);
  console.log(`\n▶ Running tests/${file}`);
  const result = spawnSync(process.execPath, [fullPath], {
    stdio: 'inherit',
    cwd: path.join(__dirname, '..')
  });

  if (result.status === 0) {
    passedSuites += 1;
  } else {
    failedSuites.push({ file, status: result.status });
  }
}

console.log('\n========================================');
console.log(`SUITES PASSED: ${passedSuites} / ${testFiles.length}`);
if (failedSuites.length > 0) {
  console.error('FAILED SUITES:');
  for (const failure of failedSuites) {
    console.error(`  ✗ tests/${failure.file} (exit code ${failure.status})`);
  }
  console.log('========================================');
  process.exit(1);
}
console.log('ALL TYPEFLOW TEST SUITES PASSED! 🚀');
console.log('========================================');
