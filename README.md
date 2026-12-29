# 📚 LibraryOS – Smart Library Management System

A modern, responsive, browser-based Library Management System built with HTML5, CSS3 and Vanilla JavaScript.

LibraryOS helps manage books, members, book issuing and returning, reservations, fines, reports and other everyday library operations through a clean dashboard.

## 🌐 Live Demo

**Live Application:**  
https://kawsarmoral.github.io/Llibrary-Management-System/

**Admin Login:**  
https://kawsarmoral.github.io/Llibrary-Management-System/login.html

## 🔐 Demo Admin Access

Use the following credentials to access the demonstration login:

| Credential | Demo Access |
|---|---|
| Username | `admin` |
| Password | `Admin@2026` |

*These are public demonstration credentials, not private production credentials.*

## ✨ Features

### 📊 Dashboard & Notifications
- Overview of library activity and records.
- Notifications for overdue books and books due soon.
- Alerts for reservations that are ready.

### 📚 Book Management
- Add, edit and delete books.
- Search and manage book records.
- Track available and issued books.
- Manage book details and quantities.

### 👥 Member Management
- Add, edit and delete member records.
- Search registered members.
- View member details.

### 🔄 Issue & Return Management
- Issue books to registered members.
- Record returned books.
- Track active loans and due dates.
- Identify overdue books.

### 📝 Reservations & Waitlist
- Create book reservations.
- Manage waiting and ready reservation statuses.
- Fulfil reservations by issuing books.
- Cancel reservations.

### 💰 Fine Management
- Calculate overdue fines using a configurable daily rate.
- Track paid and unpaid fines.
- Export fine records.

### 📈 Reports & Export
- View library statistics and circulation information.
- Print reports and supported pages.
- Export supported records as CSV files.

### ⚙️ Settings & Customization
- Customize the library name.
- Set the daily fine rate.
- Configure the default loan period.
- View the activity log.
- Switch between light and dark mode.

### 💾 Backup & Restore
- Download a JSON backup of application data.
- Restore data and settings from a JSON backup.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| Vanilla JavaScript | Application functionality |
| LocalStorage | Browser-based data storage |
| JSON | Data backup and restore |
| CSV | Data export |
| GitHub Pages | Website hosting |

## 📂 Project Structure

```text
Llibrary-Management-System/
│
├── index.html
├── style.css
├── app.js
├── advanced.js
└── README.md
```

## 🚀 Getting Started

### Requirements
- A modern web browser.
- No PHP or MySQL installation required.
- No Node.js or package manager required.

### Run Locally

1. Clone the repository:

```bash
git clone https://github.com/kawsarmoral/Llibrary-Management-System.git
```

2. Open the project folder:

```bash
cd Llibrary-Management-System
```

3. Open `index.html` in your browser.

## 💾 Data Storage

LibraryOS uses browser LocalStorage to store application records.

- Data is saved in the browser and device where the application is used.
- Data does not automatically synchronize between different browsers or devices.
- Use the JSON Backup/Restore feature to transfer data manually.
- Clearing browser data may remove saved records, so keep regular backups.

**Note:** This is a frontend-based application. The demonstration login is not a substitute for secure server-side authentication.

## 👨‍💻 Developer

**GitHub:** https://github.com/kawsarmoral

**Email:** kawsherahammad55@gmail.com

## 📄 License

This project is shared for educational and demonstration purposes. No specific open-source license has been assigned.

---

⭐ If you find this project useful, consider giving the repository a star!

**Built with ❤️ using HTML, CSS and JavaScript.**
