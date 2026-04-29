# JobTrackr

JobTrackr is a React + Vite job application tracker being built as a portfolio project.

The aim is to create a clean MVP that allows users to track job applications through key stages of the job search process, while also demonstrating practical frontend development skills in React.

## Project Goals

This project is being built to demonstrate:

- React component structure
- reusable UI components
- CRUD functionality
- state management
- search and filtering
- local storage persistence
- clean, wireframe-led UI development

## MVP Features

Planned MVP functionality includes:

- add a job application
- edit an existing job
- delete a job
- update application status
- search jobs
- filter jobs by status
- save data with local storage

## Current Progress

Completed so far:

- created the project with Vite and React
- defined a sensible MVP
- created an initial wireframe in Figma
- replaced the default Vite starter content in `App.jsx`
- created the main component structure in `src/components`
- added initial components for:
  - `Header`
  - `StatsCards`
  - `SearchBar`
  - `JobForm`
  - `JobList`
  - `JobCard`
- connected the main layout in `App.jsx`
- structured the `Header` component around the wireframe
- built `StatsCards` as a reusable summary row
- built `SearchBar` with controlled search and status filter inputs
- built `JobForm` with controlled fields and submit handling
- built `JobCard` as a reusable card for one job application
- built `JobList` as a parent component for rendering multiple `JobCard` components
- added job data in `App.jsx` using React state
- passed job data from `App.jsx` into `JobList` and `JobCard` using props
- updated `StatsCards` to calculate totals from the jobs array
- connected `SearchBar` to filter the rendered jobs list
- added create and delete job functionality
- added `localStorage` persistence so jobs remain after refresh
- standardised statuses across form, search, stats, and sample data
- rebuilt `App.css` into a cleaner, responsive structure for the header, stats, search bar, form, and job list

## Workflow Notes

This project is being developed incrementally in stages:

1. component structure
2. static layout
3. app state
4. dynamic rendering with props
5. form structure and inputs
6. CRUD functionality
7. search and filtering
8. local storage persistence
9. styling from wireframe
10. testing and polish
11. deployment

## AI-Assisted Development

AI has been used as a learning and support tool during development using the Codex extension.

This has included:

- reviewing component structure
- discussing semantic HTML choices
- checking React component patterns
- using Figma integration to inspect the wireframe layout
- helping plan next implementation steps
- explaining parent/child component data flow
- walking through props, state, `.map()`, derived data, and `localStorage`
- helping translate a basic wireframe into practical CSS layout decisions

All code decisions and implementation understanding are being worked through as part of the learning process, rather than simply copying finished solutions.

## Next Steps

Short-term next steps are:

- give the UI a final visual tidy if needed
- add a small amount of testing for key flows
- consider whether to add edit/update-status behaviour in a future iteration
- deploy the app to a static hosting platform
- update the portfolio/LinkedIn project write-up with screenshots and live links

## Tech Stack

- React
- Vite
- JavaScript/JSX
- HTML/CSS
- Figma
- Codex Extension

## Status

In progress.
