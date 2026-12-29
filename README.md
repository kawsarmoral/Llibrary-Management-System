# LibraryOS — Library Management System

A polished, responsive library management demo built with plain HTML, CSS and JavaScript. It is designed to publish directly with **GitHub Pages**—no server, build step or paid hosting required.

## Included sections

1. **Overview** — catalogue, member, issued and overdue statistics; recent activity and category overview.
2. **Book collection** — add, edit, delete, search and filter books.
3. **Members** — register, search and remove members.
4. **Issue & return** — issue available books, track due dates and mark returns.
5. **Reports** — collection summary and CSV export.
6. **Reservations & waitlist** — reserve titles, manage pickup-ready requests and fulfil reservations.
7. **Fines & dues** — calculate overdue fines using a configurable daily rate and record payments.
8. **Settings & backup** — customise library name, loan period and fine rate; export/import a full JSON backup.
9. **Convenience tools** — dark mode, notifications, print-friendly reports and audit history stored with the local data.

## Run locally

Open `index.html` in a browser. For best results, use VS Code Live Server or any simple static web server.

## Publish on GitHub Pages

1. Sign in to GitHub and create a **Public** repository, for example `library-management-system`.
2. Upload `index.html`, `style.css`, `app.js`, `advanced.js`, and `README.md` to the repository root (not inside another nested folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for the deployment. Your site will be available at:
   `https://YOUR-USERNAME.github.io/library-management-system/`

## Advanced features and demo limitation

This is a **static frontend demo**. Records are stored in the current browser's `localStorage`; JSON backup/restore is included. The data is not shared between devices or users, and it is not a secure production database. GitHub Pages does not execute PHP, Node.js, or MySQL. Keep your existing XAMPP/PHP/MySQL project separate if you need real multi-user login and a shared database.

Reservations are created using book/member IDs shown in the tables. Fines are calculated for currently issued overdue loans using the configured daily rate. This is an academic demo, not a payment gateway or a secure multi-user library system.

## Reset demo data

In the browser developer console, run:

```js
localStorage.removeItem("libraryos-demo-v1");
location.reload();
```

The app will reload its sample records.
