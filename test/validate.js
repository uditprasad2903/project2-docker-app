// validate.js — Automated test suite for Dockerized Web Application
// Tests run as part of the CI pipeline to verify project integrity

const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;
let total = 0;

function test(description, fn) {
  total++;
  try {
    fn();
    passed++;
    console.log(`  ✓ ${description}`);
  } catch (error) {
    failed++;
    console.error(`  ✗ ${description}`);
    console.error(`    Error: ${error.message}`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message || 'Assertion failed');
}

console.log('\n🧪 Running Dockerized Web App validation tests...\n');

// Test 1: Project structure
test('Project root contains index.html', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'index.html')), 'index.html not found');
});

test('Project root contains package.json', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'package.json')), 'package.json not found');
});

test('Project root contains Dockerfile', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'Dockerfile')), 'Dockerfile not found');
});

test('Project root contains docker-compose.yml', () => {
  assert(fs.existsSync(path.join(__dirname, '..', 'docker-compose.yml')), 'docker-compose.yml not found');
});

test('.github/workflows directory exists with CI/CD config', () => {
  const workflowPath = path.join(__dirname, '..', '.github', 'workflows');
  assert(fs.existsSync(workflowPath), 'Workflow directory not found');
  const files = fs.readdirSync(workflowPath);
  assert(files.length > 0, 'No workflow files found');
});

// Test 2: HTML content validation
test('index.html has valid HTML5 doctype', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(html.includes('<!DOCTYPE html>'), 'Missing HTML5 doctype');
});

test('index.html has proper meta viewport tag', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(html.includes('viewport'), 'Missing viewport meta tag');
});

test('index.html contains name "Udit Prasad"', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(html.includes('Udit Prasad'), 'Name not found in HTML');
});

test('index.html contains email link', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(html.includes('uditprasad32@gmail.com'), 'Email not found');
});

test('index.html contains LinkedIn profile link', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(html.includes('linkedin.com/in/uditprasad32'), 'LinkedIn not found');
});

test('index.html contains GitHub profile link', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert(html.includes('github.com/uditprasad2903'), 'GitHub not found');
});

// Test 3: Dockerfile validation
test('Dockerfile has FROM instruction', () => {
  const dockerfile = fs.readFileSync(path.join(__dirname, '..', 'Dockerfile'), 'utf8');
  assert(dockerfile.includes('FROM'), 'Missing FROM instruction');
});

test('Dockerfile has EXPOSE instruction', () => {
  const dockerfile = fs.readFileSync(path.join(__dirname, '..', 'Dockerfile'), 'utf8');
  assert(dockerfile.includes('EXPOSE'), 'Missing EXPOSE instruction');
});

test('Dockerfile has CMD or ENTRYPOINT', () => {
  const dockerfile = fs.readFileSync(path.join(__dirname, '..', 'Dockerfile'), 'utf8');
  assert(dockerfile.includes('CMD') || dockerfile.includes('ENTRYPOINT'), 'Missing CMD or ENTRYPOINT');
});

// Test 4: docker-compose.yml validation
test('docker-compose.yml has version defined', () => {
  const compose = fs.readFileSync(path.join(__dirname, '..', 'docker-compose.yml'), 'utf8');
  assert(compose.includes('version'), 'Missing version in docker-compose.yml');
});

test('docker-compose.yml defines services', () => {
  const compose = fs.readFileSync(path.join(__dirname, '..', 'docker-compose.yml'), 'utf8');
  assert(compose.includes('services:'), 'Missing services in docker-compose.yml');
});

test('docker-compose.yml defines database service', () => {
  const compose = fs.readFileSync(path.join(__dirname, '..', 'docker-compose.yml'), 'utf8');
  assert(compose.includes('db:') || compose.includes('database:'), 'Missing database service');
});

// Test 5: Package.json validation
test('package.json has required scripts', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
  assert(pkg.scripts && pkg.scripts.test, 'Missing test script');
  assert(pkg.scripts && pkg.scripts.build, 'Missing build script');
  assert(pkg.scripts && pkg.scripts.lint, 'Missing lint script');
  assert(pkg.scripts && pkg.scripts['docker:build'], 'Missing docker:build script');
  assert(pkg.scripts && pkg.scripts['compose:up'], 'Missing compose:up script');
});

test('package.json has correct project name', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
  assert(pkg.name === 'dockerized-web-app', 'Incorrect project name');
});

// Test 6: CI/CD workflow validation
test('CI/CD workflow has lint job', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(workflow.includes('lint:'), 'Missing lint job');
});

test('CI/CD workflow has test job', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(workflow.includes('test:'), 'Missing test job');
});

test('CI/CD workflow has build job', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(workflow.includes('build:'), 'Missing build job');
});

test('CI/CD workflow has deploy job', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(workflow.includes('deploy:'), 'Missing deploy job');
});

test('CI/CD workflow triggers on push to main', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(workflow.includes('push:') && workflow.includes('main'), 'Missing push trigger');
});

test('CI/CD workflow triggers on pull requests', () => {
  const workflow = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'ci-cd.yml'), 'utf8');
  assert(workflow.includes('pull_request:'), 'Missing PR trigger');
});

// Summary
console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed, ${total} total\n`);

if (failed > 0) {
  process.exit(1);
} else {
  console.log('✅ All tests passed! Project is ready for deployment.\n');
}
