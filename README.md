
# HostelHub – Hostel Complaint Management System

## Overview

HostelHub is a full-stack web application designed to simplify
hostel complaint management and improve communication between
students and hostel administrators.

The platform allows students to submit complaints, track their
resolution status and receive notifications. Administrators can
manage complaints, assign staff members and monitor hostel issues
through a centralized dashboard.

## Features

### Student Portal

- Student registration and secure login
- Personalized student dashboard
- Submit complaints with category and priority
- Optional image attachments
- Track complaint status
- View complaint history
- Receive notifications

### Admin Portal

- Secure administrator login
- Dedicated admin dashboard
- View and manage student complaints
- Assign complaints to staff members
- Update complaint resolution status
- View complaint analytics
- Manage staff members
- View registered students

### User Interface

- Modern purple and lavender theme
- Responsive website design
- Separate student and admin dashboards
- Interactive sidebar navigation
- Public home page with About and Contact sections

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MySQL | Database management |
| bcryptjs | Password hashing |
| Express Session | User authentication |
| Multer | Image uploads |
| Chart.js | Data visualization |

## System Workflow

1. A student registers and logs into the portal.
2. The student submits a hostel-related complaint.
3. The administrator reviews the complaint.
4. The administrator assigns a staff member.
5. The complaint status is updated.
6. The student receives notifications and tracks progress.

## Complaint Categories

- Electricity
- Water
- Plumbing
- Mess
- Cleaning
- Internet
- Furniture
- Other

## Complaint Status

- Submitted
- In Progress
- Resolved

## Installation and Setup

### Prerequisites

- Node.js
- MySQL Server
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/hostel-complaint-portal.git
cd hostel-complaint-portal
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the database

Import the `schema.sql` file into MySQL to create the
database and required tables.

### 4. Configure environment variables

Create a `.env` file in the root directory and configure
your database connection credentials and session secret
according to the database connection file.

Never commit the `.env` file to GitHub.

### 5. Start the application

```bash
npm start
```

Open the following URL in your browser:

http://localhost:3000

## Database Structure

The application uses the following MySQL tables:

- users
- categories
- staff
- complaints
- complaint_updates
- notifications

## Security Features

- Password hashing using bcryptjs
- Session-based authentication
- Student and administrator roles
- Protected complaint image access
- Image upload size restrictions
- Environment-based secret configuration

## Screenshots

Screenshots of the application will be added here.

## Live Demo

Deployment in progress.

## Future Enhancements

- Email notifications
- Complaint feedback and rating system
- Automated complaint escalation
- Downloadable complaint reports
- Dedicated staff dashboard
- Mobile application

## Project Objective

The objective of HostelHub is to replace traditional manual
complaint management with a digital platform that promotes
transparency, accountability and efficient complaint resolution.

## Live Demo

[Hostel Complaint Portal](https://hostel-portal.up.railway.app)

## Author

Developed by YOUR_NAME

## Acknowledgements

This project was developed to improve hostel management
through modern web development technologies.
