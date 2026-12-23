# Wingo department reports

A frontend-only dashboard (HTML, CSS, JavaScript) for the monthly department reports.

1. A department lead signs in, fills in the report and sends it.
2. Management checks it, corrects it or sends it back, and scores it from 1 to 10.
3. When every report is approved, management finalizes the month and saves the designed archive (PDF or HTML).

Open `index.html` in a browser. There is nothing to install.

- Sign-in is simulated: any email and password work, and passwords are never stored.
- Reports are kept in the browser's localStorage, so they stay on one computer.
- The dashboard opens with demo reports from `demo-data.js`. Every name, number and event in them is made up.
