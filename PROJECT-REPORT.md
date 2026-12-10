# Project Report — Lead Management System

**Task ID:** WD-CRM-002  
**Student Code:** DAS-CRM-002  
**Domain:** CRM — Lead Management & Sales

## 1. Objective
The objective of this project is to develop a responsive Lead Management System that helps a sales team capture prospect details, organize leads, track their progress through a sales pipeline and schedule follow-up activities. The system provides a simple interface to monitor lead status and conversion performance.

## 2. Technologies used
- **HTML5:** Created the structure of the dashboard, lead list, pipeline, follow-up and report sections.
- **CSS3:** Designed the interface using reusable styles, CSS Grid, Flexbox and media queries for responsive layouts.
- **JavaScript:** Implemented lead operations, search, filtering, sorting, Kanban status changes, reminders, reports and CSV export.
- **Local Storage:** Preserves lead and follow-up data in the browser without requiring a database.

## 3. Features implemented
1. Dashboard showing lead totals and pipeline statistics.
2. Add, edit, view and delete lead records.
3. Search by contact name, company, email or phone.
4. Filter by lead status and source; sort the lead list.
5. Kanban board with New, Contacted, Qualified, Lost and Converted columns.
6. Drag-and-drop status changes and a status selector.
7. One-click lead conversion to customer.
8. Follow-up scheduling, completion and deletion.
9. Reports for lead status, source distribution and conversion rate.
10. CSV export, responsive mobile layout and dark mode.

## 4. Learning outcomes
This project provided practical experience in building a multi-section web application with HTML, CSS and JavaScript. It strengthened understanding of DOM manipulation, event handling, arrays and objects, form validation, browser local storage, responsive design and data presentation.

## 5. Challenges
The main challenge was keeping the dashboard, lead table, Kanban board and reports synchronized when lead data changes. This was handled by using a common JavaScript data array and a render function to refresh the interface after each operation. Another challenge was making wide data tables and the pipeline usable on smaller screens; horizontal scrolling and responsive layouts were used.

## 6. Conclusion
The Lead Management System demonstrates the basic workflow of a sales CRM. It provides the core features required to organize leads and follow-up activities in a clean, responsive frontend application. The project can be extended in the future with real authentication, a backend database and actual email/SMS integrations.
