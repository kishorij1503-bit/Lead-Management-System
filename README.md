
# LeadFlow - Lead Management System (CRM)

**Internship Task:** Lead Management System (CRM)  
**Task ID:** WD-CRM-002  
**Student Code:** DAS-CRM-002  
**Organization:** Data Alcott Systems

## 1. Project Overview

LeadFlow is a browser-based Lead Management System designed to help businesses capture, organize, track and convert potential customers into customers.

The application provides a dashboard, lead management, sales pipeline, follow-up scheduling, conversion tracking, reports and user management.

## 2. Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser LocalStorage
- Font Awesome Icons
- Google Fonts

No backend or database is required for this frontend prototype.

## 3. Project Structure

```text
Lead-Management-System/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── PROJECT-REPORT.md
│
└── screenshots/
    ├── dashboard.png
    ├── lead-list.png
    ├── kanban-board.png
    ├── add-lead.png
    ├── lead-details.png
    ├── follow-ups.png
    ├── reports.png
    └── mobile-view.png
```

## 4. Features

### Core Features

- Dashboard with lead statistics
- Add, edit and delete leads
- Search leads by name, email, company or phone
- Filter leads by status and source
- Sort leads by date, name and lead score
- Detailed lead profile
- Activity history and timeline
- Kanban sales pipeline
- Follow-up scheduling
- Follow-up completion tracking
- Convert qualified leads into customers
- Simulated login and registration
- User profile management
- Responsive interface
- LocalStorage data persistence

### Bonus Features

- Dashboard data visualization
- Lead source analysis
- Automatic lead scoring
- Email communication simulation
- SMS communication simulation
- CSV lead export
- CSV report export
- Dark mode

## 5. How to Run

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Register a demo account.
5. Log in using the registered email and password.
6. Start adding and managing leads.

A local development server such as VS Code Live Server can also be used.

## 6. Data Storage

The project uses browser LocalStorage to store:

- Lead information
- Follow-up activities
- Registered demo accounts
- Current login session
- Theme preference

Data remains available after refreshing the page in the same browser.

Clearing browser storage will remove locally saved application data.

## 7. Lead Scoring

The application calculates a score out of 100 using:

- Contact information completeness
- Phone number availability
- Company information
- Lead source
- Estimated lead value
- Sales progress

Scores are classified as:

- High: 75 and above
- Medium: 45–74
- Low: Below 45

## 8. Important Notes

This project is a frontend demonstration.

- Login and registration are simulated using LocalStorage.
- Passwords are not securely protected.
- Email and SMS actions are simulations only.
- No actual messages are sent.
- No real backend customer database is connected.

For production use, secure backend authentication, database storage and real communication services would be required.

## 9. Screenshots

Add screenshots of the actual running application to the `screenshots` folder.

Recommended screenshots:

1. Dashboard
2. Lead List
3. Kanban Board
4. Add Lead Form
5. Lead Details
6. Follow-up Scheduler
7. Reports
8. Mobile View

## 10. Deployment

The project can be deployed using:

- GitHub Pages
- Netlify
- Vercel

For GitHub Pages, upload the project files to a public GitHub repository and enable Pages from the repository settings.

## 11. Internship Task Link

https://www.freeinternships.in/blog/

Create a post under the Task Submit category and include the project title, student code, GitHub repository link, YouTube demonstration link and project screenshots.

## 12. Author

Developed as part of the Data Alcott Systems Web Development Internship.
