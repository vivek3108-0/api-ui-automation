# Todo App Testing Suite

A comprehensive Playwright testing framework that demonstrates both UI and API testing capabilities. Built to practice modern testing methodologies and automation patterns.

## What This Project Tests

### UI Testing (TodoMVC React App)
- Add new todo items
- Mark todos as complete/incomplete
- Edit existing todos
- Delete todos
- Filter todos by status (All/Active/Completed)

### API Testing (JSONPlaceholder)
- Get all todos
- Get single todo by ID
- Create new todo (POST)
- Update todo completely (PUT)
- Update todo partially (PATCH)
- Delete todo
- Handle error cases
- Filter todos by user and status

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Only UI Tests
```bash
npm run test:ui
```

### Run Only API Tests
```bash
npm run test:api
```

### Run Tests with Browser Visible
```bash
npm run test:headed
```

### View Test Report
```bash
npm run test:report
```

## Project Structure

```
├── tests/
│   ├── todo-ui.spec.js    # UI tests using TodoMVC
│   └── todo-api.spec.js   # API tests using JSONPlaceholder
├── playwright.config.js   # Playwright configuration
├── package.json           # Project dependencies and scripts
└── README.md              # This file
```

## Test Applications

- **UI Tests**: https://todomvc.com/examples/react/dist/
- **API Tests**: https://jsonplaceholder.typicode.com/todos

## Key Features

- **Cross-browser Compatibility**: Automated testing across Chrome, Firefox, and Safari
- **Comprehensive Reporting**: HTML reports with detailed test execution results
- **Error Handling**: Automatic screenshot capture on test failures
- **Performance Optimized**: Parallel test execution for faster feedback
- **Clean Architecture**: Well-structured codebase following testing best practices
- **Robust Implementation**: Retry mechanisms and proper wait strategies

## Implementation Notes

This testing suite was developed to explore different aspects of automated testing. The UI tests focus on user interaction patterns while the API tests validate backend functionality and data integrity.

The framework includes retry mechanisms and robust error handling to ensure reliable test execution in different environments. Future enhancements could include integration tests that combine both UI and API validation flows.

## Technical Highlights

- Implemented custom page load utilities with fallback strategies
- Added comprehensive error handling and retry logic  
- Configured cross-browser compatibility testing
- Integrated multiple reporting formats (HTML and JUnit XML)
- Optimized test execution with parallel processing
