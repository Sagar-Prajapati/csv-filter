# CSV Upload & Dynamic Filters

**Assignment submission** — MERN Stack Developer task.

A React web page that lets users upload a CSV file, view it in a structured table, and refine results with multiple dynamic column filters. Built entirely in the browser (no backend or database).

## Features

- Upload CSV files only (max **5 MB**)
- View data in a scrollable table with sticky headers and a `#` index column
- Flexible filtering by any column
- Multiple filters at once
- Add, edit, remove, and clear filters dynamically
- Pagination: **100 rows per page** on filtered results
- Client-side only — data stays in browser memory

## Tech stack

- React 18
- Vite
- PapaParse
- ESLint

## Project structure

```
src/
  App.jsx
  main.jsx
  components/
    pages/CsvFilter.jsx      # page state, parse, filter, pagination
    common/
      FileUpload.jsx
      FilterBar.jsx
      DataTable.jsx
  constants/csvFilter.js     # page size, max file size, operators
  utils/csv.js               # CSV helpers and filter matching
  styles/csv-filter.css
```

## Getting started

```bash
npm install
npm run dev
```

## Live demo

`https://sagar-prajapati.github.io/csv-filter/`

## Notes

- CSV parsing and filtering run fully in the browser; nothing is uploaded to a server
- Incomplete filter values (except “is empty”) are ignored so half-filled filters do not hide all rows
- Changing filters or uploading a new file resets pagination to page 1
