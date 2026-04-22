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
- structured the `StatsCards` component as a reusable summary row
- began exploring the `JobForm` structure with labelled fields, a status dropdown, notes textarea, and submit button
- built `JobCard` as a reusable card for one job application
- built `JobList` as a parent component for rendering multiple `JobCard` components
- added hardcoded job data in `App.jsx` using React state
- passed job data from `App.jsx` into `JobList` and `JobCard` using props
- updated `StatsCards` to calculate totals from the jobs array
- started search and status filter state in `App.jsx`
- connected `SearchBar` inputs to controlled state values
- added a small amount of CSS for the lower layout with `.bottom-section`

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
- walking through props, state, `.map()`, and derived data

All code decisions and implementation understanding are being worked through as part of the learning process, rather than simply copying finished solutions.

## Next Steps

Short-term next steps are:

- finish the search and status filtering logic in `App.jsx`
- pass filtered jobs into `JobList`
- continue refining the `JobForm` structure and status options
- connect `JobForm` submit handling to add new jobs
- add edit and delete behaviour for job cards
- improve status naming so form options, filters, stats, and job data stay consistent
- start styling the header, stats cards, form, search bar, and job list in `App.css`
- test the current layout in the browser with `npm run dev`
- revisit performance, testing, and CSS framework decisions once the core MVP flow is working

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Figma

## Status

In progress.
