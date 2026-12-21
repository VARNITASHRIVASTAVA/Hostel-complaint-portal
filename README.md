# HostelHub – Hostel Complaint Management System

A full-stack web application for managing hostel complaints and improving communication between students and hostel administrators.

## Live Demo

[Visit Hostel Complaint Portal](https://hostel-portal.up.railway.app)

The application and MySQL database are hosted on Railway. Availability depends on the hosting plan and service status.

## Features

### Student Portal
- Student registration and login
- Personalized dashboard
- Complaint submission with category, priority and optional image attachment
- Complaint history and status tracking
- Notifications about complaint updates

### Admin Portal
- Administrator login and dashboard
- Complaint management and staff assignment
- Complaint status updates
- Complaint analytics
- Staff management and registered student records

### User Interface
- Purple and lavender theme
- Responsive layout and sidebar navigation
- Public home page with About and Contact sections

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5, CSS3, JavaScript | Frontend |
| Node.js, Express.js | Backend |
| MySQL, mysql2 | Database |
| bcryptjs | Password hashing |
| express-session | Session-based authentication |
| Multer | Image uploads |
| Chart.js | Dashboard analytics |
| GitHub | Version control |
| Railway | Cloud hosting |

## System Workflow

1. A student registers and logs in.
2. The student submits a hostel-related complaint.
3. An administrator reviews the complaint and assigns staff.
4. The administrator updates the complaint status.
5. The student receives notifications and tracks progress.

**Complaint categories:** Electricity, Water, Plumbing, Mess, Cleaning, Internet, Furniture and Other.

**Complaint statuses:** Submitted, In Progress and Resolved.

## Local Installation

### Prerequisites

- Node.js and npm
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/VARNITASHRIVASTAVA/Hostel-complaint-portal.git
cd Hostel-complaint-portal
```

Repository access may be required if it is private.

### 2. Install dependencies

```bash
npm install
```

### 3. Set up the database

Import `schema.sql` into your local MySQL server using MySQL Workbench or the MySQL command line. For Railway, use `railway-schema.sql` with the existing cloud database selected.

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=hostel_portal
SESSION_SECRET=your_long_random_secret
PORT=3000
```

Generate a random session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Never commit `.env` or real credentials to GitHub.

### 5. Create accounts

Register a student through the portal. The existing `seed.js` is intended for local demonstration only; do not use its default credentials in a public deployment. Create a secure administrator account with a bcrypt-hashed password.

### 6. Start the application

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Database Structure

| Table | Purpose |
|---|---|
| users | Student and administrator accounts |
| categories | Complaint categories |
| staff | Hostel staff records |
| complaints | Submitted complaints |
| complaint_updates | Complaint status history |
| notifications | Student notifications |

## Deployment

The project uses Railway for Node.js hosting and MySQL. The application starts with `npm start` and uses the hosting platform's assigned port. Database credentials and session secrets are configured through environment variables.

When automatic deployment is enabled, pushing changes to the connected GitHub branch triggers a redeployment.

## Security and Production Considerations

- Password hashing and role-based access
- Authenticated access to complaint images
- Image upload limit of 2 MB
- Environment-based secret configuration
- Before real-world use, verify persistent image storage, production session storage, secure cookies, private database networking and end-to-end functionality.

## Future Enhancements

- Email notifications
- Complaint feedback and ratings
- Automated complaint escalation
- Downloadable complaint reports
- Dedicated staff dashboard
- Mobile application

## Project Objective

To replace manual hostel complaint management with a digital platform that promotes transparency, accountability and efficient complaint resolution.

## Live Demo

[Hostel Complaint Portal](https://hostel-portal.up.railway.app)

## Author

**Varnita Shrivastava**

[GitHub Profile](https://github.com/VARNITASHRIVASTAVA)
