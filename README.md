# User Management Table UI Upgrade

A responsive, dependency-free HTML/CSS/JavaScript reconstruction of the uploaded video.

## Screen content recreated
- Heading: `USER MANAGEMENT TABLE UI UPGRADE`
- Subtitle: `HTML | CSS`
- Basic Table UI with ID, Name, Role, Status columns:
  - #001 Ajay Sharma — UI Designer — Active
  - #002 Rahul Karma — Frontend — Pending
  - #003 Neha Verma — UI/UX — Offline
- Premium Table UI with search field, Filter control, Add User button, selection checkboxes, avatar initials, role, status, action menu and pagination.
- Initial premium table records show Ajay Sharma, Rahul Karma and Neha Verma.
- Footer banner: `FOLLOW FOR MORE UI INSPIRATION`.
- HTML and CSS code-preview panels based on the visible snippets in the video.

## Working interactions
- Search across name, email, role, status and ID.
- Filter users by Active, Pending or Offline status.
- Add users using the modal form.
- Edit and delete users from the row action menu.
- Select individual rows or all visible rows; clear selection.
- Paginate through 20 sample users, 3 per page.
- Responsive layout for mobile and desktop.

## Run locally
No dependencies or build tools are needed.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
user-management-table-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Important scope
This is a front-end demo. User data is stored in JavaScript memory and resets when the page reloads. No database, authentication, API, or server-side persistence is connected. The video shows HTML/CSS code panels, but not all original source text is legible; this project is a complete runnable reconstruction of the visible UI and interactions, not a byte-for-byte transcription of every original line.
