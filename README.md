# 📚 LibraryOS — Smart Library Management System

<p align="center">
  <strong>A Modern, Responsive & Smart Library Management Experience</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/LocalStorage-Browser_Storage-green?style=for-the-badge" alt="LocalStorage">
  <img src="https://img.shields.io/badge/Responsive-Design-blueviolet?style=for-the-badge" alt="Responsive">
</p>

<p align="center">
  A complete browser-based library management solution designed to make managing books, members, borrowing, returns, reservations and library records easier, faster and smarter.
</p>

---

## 🌐 Live Preview

**GitHub Repository:**  
https://github.com/kawsarmoral/Llibrary-Management-System

**Live Website:**  
Not deployed yet.

**Run Locally:** Use Visual Studio Code with the Live Server extension.

---

## 📖 About The Project

**LibraryOS** is a modern and responsive Library Management System developed using HTML5, CSS3 and Vanilla JavaScript.

It provides an organized dashboard where library administrators can manage book collections, member records, borrowing transactions, returns, reservations, fines and reports from one place.

The application features a clean user interface, interactive dashboard, dark mode, notification system, activity history, data export and backup/restore functionality.

Unlike traditional library management applications, LibraryOS runs directly in a web browser without requiring PHP, MySQL, Node.js or a separate backend server.

All application records are stored locally in the browser using LocalStorage.

## ✨ Key Features

### 📊 Dashboard & Overview
- Modern and interactive dashboard.
- Total books and registered members overview.
- Currently issued and overdue book statistics.
- Recent library activity.
- Book category overview.
- Popular books overview.

### 📚 Book Management
- Add new books to the collection.
- Edit existing book information.
- Delete book records.
- Search books by title, author or ISBN.
- Filter books by category.
- Manage total and available quantities.
- Track book availability.

### 👥 Member Management
- Add new library members.
- View registered member information.
- Search members by name, email or phone.
- Remove member records.
- Track member borrowing activity.

### 🔄 Issue & Return Management
- Issue books to registered members.
- Record book return transactions.
- Track active borrowing records.
- Manage issue dates and due dates.
- Identify overdue books.
- Filter issued, returned and overdue records.

### 📝 Reservations & Waitlist
- Create book reservations.
- Manage waiting lists.
- Track reservation status.
- Identify books ready for pickup.
- Complete reservations through book issuing.
- Cancel active reservations.

### 💰 Fines & Dues Management
- Automatic overdue fine calculation.
- Configurable daily fine rate.
- Track outstanding fines.
- Track paid and unpaid fines.
- Mark fines as paid.
- Export fine records.

### 📈 Reports & Analytics
- Library statistics.
- Book collection reports.
- Member statistics.
- Circulation reports.
- Overdue book information.
- Print reports.
- Export supported records as CSV.

### 🔔 Notifications & Activity History
- Notification panel.
- Overdue book alerts.
- Upcoming due-date notifications.
- Reservation status notifications.
- Recent activity tracking.
- Administrative activity log.

### ⚙️ Settings & Customization
- Customize library name.
- Configure daily fine rate.
- Set default borrowing period.
- View activity history.
- Light and dark mode.
- Print supported pages.

### 💾 Backup & Restore
- Download complete application data as JSON.
- Restore data from a JSON backup.
- Preserve library records and preferences.
- Transfer records between browsers manually.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 |
| Programming | Vanilla JavaScript |
| Data Storage | Browser LocalStorage |
| Backup Format | JSON |
| Export Format | CSV |
| Development Editor | Visual Studio Code |
| Local Development | Live Server |
| Hosting | GitHub Pages (supported) |

---

## 📂 Project Structure

```text
Llibrary-Management-System/
│
├── index.html       # Main application interface
│
├── style.css        # Application styling and responsive design
│
├── app.js           # Core application logic and management
│
├── advanced.js      # Advanced features and additional functionality
│
└── README.md        # Project documentation
```

---

## 🚀 Installation & Setup

### Requirements

- A modern web browser.
- Visual Studio Code (recommended).
- Live Server extension for VS Code.
- Git (optional).

**No PHP, MySQL, XAMPP, Node.js or database configuration is required.**

### 1. Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/kawsarmoral/Llibrary-Management-System.git
```

### 2. Open the Project Folder

```bash
cd Llibrary-Management-System
```

Open the folder in Visual Studio Code.

### 3. Install Live Server

1. Open Visual Studio Code.
2. Go to Extensions.
3. Search for `Live Server`.
4. Install the extension by Ritwick Dey.

### 4. Run the Application

1. Open `index.html`.
2. Right-click inside the editor.
3. Select **Open with Live Server**.

Alternatively, click the **Go Live** button in the VS Code status bar.

The application will open in your default browser.

Example local address:

```text
http://127.0.0.1:5500/
```

The port may vary depending on your Live Server configuration.

---

## 🌍 GitHub Pages Deployment

LibraryOS supports static hosting through GitHub Pages.

Follow these steps:

1. Open your GitHub repository.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Choose the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.
8. Wait for GitHub Pages to publish your website.

Your website URL will follow this format:

```text
https://kawsarmoral.github.io/Llibrary-Management-System/
```

Note: This is the expected GitHub Pages URL format, not confirmation that the website has already been published.

---

## 🔐 Login & Admin Access

LibraryOS currently opens directly into its management dashboard.

| Information | Details |
|---|---|
| Application Access | Direct browser access |
| Admin Dashboard | Main application dashboard |
| Admin Username | Not required |
| Admin Password | Not required |
| Authentication | Not implemented |

**Important:** This version does not currently include an authentication system. The administrator dashboard is an application interface, not a password-protected admin panel.

Do not use this version to store confidential library information or provide unrestricted access to sensitive records.

---

## 💾 Data Storage & Important Notes

LibraryOS uses the browser's LocalStorage to save application records.

- Data remains in the browser where it was created.
- No centralized database is connected.
- Data does not automatically synchronize between different devices.
- Different browsers maintain separate storage.
- Clearing browser data may permanently remove saved records.
- Use the JSON Backup & Restore feature regularly.

**Important:** GitHub Pages and Live Server only serve the static application files. They do not provide a shared backend or centralized database.

---

## 🎯 Project Objectives

- Simplify everyday library management.
- Provide an easy-to-use administrative dashboard.
- Organize book and member information.
- Improve borrowing and return tracking.
- Demonstrate modern frontend development.
- Practice JavaScript CRUD operations.
- Implement browser-based data persistence.
- Provide backup, restore and reporting functionality.

---

## 🔮 Future Improvements

Possible future enhancements include:

- Secure Admin and Member authentication.
- PHP and MySQL backend integration.
- Centralized database management.
- Multi-user access and role-based permissions.
- Cloud-based data synchronization.
- Advanced reporting and analytics.
- Email and notification integration.

---

## 👨‍💻 Developer

**Developer:** Kawsar Moral

**GitHub:**  
https://github.com/kawsarmoral

**Project Repository:**  
https://github.com/kawsarmoral/Llibrary-Management-System

**Email:** [ kawsherahammad55@gmail.com ]

---

## 📄 License

This project is currently intended for educational and learning purposes.

No specific open-source license has been assigned. Please contact the developer before redistributing or using the project commercially.

---

## ⭐ Support

If you find LibraryOS useful:

- Give this repository a ⭐ Star.
- Share it with other developers.
- Fork the repository.
- Contribute improvements.

---

<p align="center">
  <strong>LibraryOS — Making Library Management Simple, Smart & Organized.</strong>
  <br><br>
  Built with ❤️ using HTML, CSS & JavaScript.
</p>
