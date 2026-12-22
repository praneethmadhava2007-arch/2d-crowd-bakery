# 🥐 2D Crowd-Sourced Bakery

A community-driven interactive 2D bakery where visitors can suggest new bakery items, participate in trivia, and watch the bakery grow through community contributions.

**Live Website:** https://2d-crowd-bakery.vercel.app

**Admin Dashboard:** https://2d-crowd-bakery.vercel.app/admin.html

---

## 📌 Project Overview

The 2D Crowd-Sourced Bakery is an interactive web application that allows visitors to participate in building a virtual bakery.

Users can answer trivia questions, submit suggestions for new bakery items, and view community suggestions.

Administrators review submitted suggestions through a private dashboard and manage their approval status.

The project demonstrates frontend development, database integration, authentication, access control, version control, deployment, and application maintenance.

## ✨ Features

### 1. Interactive 2D Bakery
- Interactive bakery storefront.
- Shelves, display cases, and bakery counter.
- Visually organized bakery items.
- Community-approved items displayed dynamically.

### 2. Trivia System
- Random mathematics and general knowledge questions.
- Users must answer correctly before submitting suggestions.
- Immediate feedback for correct and incorrect answers.

### 3. Community Suggestion System
- Users can suggest new bakery items.
- Suggestions are stored in Supabase.
- Public suggestions are displayed on the website.
- Suggestion status is visible to visitors.
- Input validation and basic XSS protection.

### 4. Admin Dashboard
- Private administrator login using Supabase Authentication.
- Admin-only dashboard access.
- View submitted suggestions.
- Manage suggestion statuses:
  - Pending
  - Added
  - Rejected
- Approved suggestions can appear in the bakery.

### 5. Database and Security
- Supabase PostgreSQL database.
- Supabase Authentication.
- Row Level Security (RLS).
- Admin-specific database permissions.
- Controlled INSERT, SELECT, and UPDATE operations.

### 6. Deployment and Maintenance
- Git and GitHub version control.
- Feature branches and Pull Requests.
- Vercel hosting.
- Automatic deployment after merging changes into the main branch.
- Uptime monitoring.
- Git-based rollback and recovery.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | HTML5 |
| Styling | CSS3 |
| Programming | JavaScript |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Database Security | Supabase RLS |
| Version Control | Git |
| Repository | GitHub |
| Deployment | Vercel |
| Monitoring | UptimeRobot |

---

## 📂 Project Structure

```text
2d-crowd-bakery/
│
├── index.html
├── style.css
├── script.js
│
├── admin.html
├── admin.css
├── admin.js
│
├── README.md
├── CHANGELOG.md
└── .gitignore
```

### Important Files

- `index.html` – Main bakery website.
- `style.css` – Main website styling and 2D bakery layout.
- `script.js` – Trivia, suggestion submission, and public bakery functionality.
- `admin.html` – Private administrator dashboard.
- `admin.css` – Admin dashboard styling.
- `admin.js` – Admin authentication and suggestion management.
- `README.md` – Project documentation.
- `CHANGELOG.md` – Project updates and release history.

---

## ⚙️ Installation and Setup

### Prerequisites

- Git
- GitHub account
- Code editor (VS Code recommended)
- Supabase account

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/2d-crowd-bakery.git
```

### 2. Navigate to the Project

```bash
cd 2d-crowd-bakery
```

### 3. Open in VS Code

```bash
code .
```

### 4. Run Locally

Open `index.html` using VS Code Live Server or another local static HTTP server.

---

## 🗄️ Supabase Database Integration

The project uses Supabase to store and manage community suggestions.

### Suggestions Table

The `suggestions` table stores submitted bakery items.

Main fields include:

- `id`
- `suggestion`
- `status`
- `created_at`

### Database Operations

- INSERT – Store new community suggestions.
- SELECT – Retrieve public and admin suggestions.
- UPDATE – Allow administrators to change suggestion statuses.

### Authentication and Authorization

Supabase Authentication manages administrator login.

Administrator access is checked using the authenticated user's UID.

Row Level Security policies enforce database permissions independently of frontend checks.

---

## 🚀 Deployment

The website is deployed using Vercel and connected to the GitHub repository.

### Deployment Workflow

1. Create a feature branch.
2. Make code changes.
3. Test the changes locally.
4. Commit and push the branch.
5. Create a Pull Request.
6. Review and merge into `main`.
7. Vercel automatically deploys the updated website.

---

## 🌿 Git Workflow

Example commands:

```bash
# Check current branch
git branch

# Create a feature branch
git checkout -b feat/new-feature

# Check modified files
git status

# Stage changes
git add .

# Commit changes
git commit -m "feat: add new bakery feature"

# Push branch
git push -u origin feat/new-feature
```

After reviewing and merging the Pull Request, verify the production deployment.

---

## 🔄 Maintenance and Rollback

If a deployment introduces a problem:

1. Identify the problematic commit.
2. Review the Git history.
3. Revert the problematic commit.
4. Push the rollback change.
5. Verify the Vercel deployment.

Example:

```bash
git log --oneline

git revert COMMIT_ID

git push origin main
```

---

## 🔮 Future Improvements

- Individual admin role management.
- More interactive bakery animations.
- Custom illustrations for community suggestions.
- Improved trivia question categories.
- Better mobile responsiveness.
- Automated testing and CI/CD workflows.
- Enhanced security and monitoring.

---

## 👨‍💻 Project Purpose

This project was developed to gain practical experience in:

- Frontend web development.
- Supabase database integration.
- Authentication and authorization.
- Git and GitHub collaboration.
- Feature branching and Pull Requests.
- Cloud deployment using Vercel.
- Application monitoring and maintenance.

**Project:** 2D Crowd-Sourced Bakery

**Repository:** 2d-crowd-bakery

**Status:** Deployed and maintained.