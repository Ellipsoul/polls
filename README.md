# Polling App

A modern, responsive Angular web application for creating and participating in polls with real-time results.

## Features

- **Create Polls**: Design custom polls with title, description, and multiple options
- **Vote**: Participate in polls with single-choice or multiple-choice voting
- **Real-time Results**: View vote counts and percentages with visual progress bars
- **Local Storage**: All data persists in your browser's Local Storage
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Clean UI**: Minimalistic, accessible interface with touch-friendly controls

## Tech Stack

- Angular 21.2.1 (Standalone Components)
- TypeScript
- SCSS
- RxJS (BehaviorSubject for reactive updates)
- Local Storage API

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.1.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

```bash
npm install
```

### Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Usage

1. **View Polls**: The home page displays all available polls
2. **Create a Poll**:
   - Click "Create New Poll"
   - Enter a title and optional description
   - Add at least 2 options
   - Choose between single-choice or multiple-choice
   - Submit to create the poll
3. **Vote on a Poll**:
   - Click "Vote" on any poll you haven't voted on
   - Select your choice(s)
   - Submit your vote
4. **View Results**:
   - After voting, view results automatically
   - Or click "View Results" on polls you've already voted on
   - See vote counts, percentages, and visual bars

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
