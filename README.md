# 🗣️ Speakly - Community Forum Web Application

Welcome to **Speakly** – a dynamic full-stack community forum that connects users with shared interests through posts, voting, and discussions. Speakly supports post sharing, user roles (User/Admin), membership upgrades, announcement broadcasting, and content moderation — all within a beautifully responsive UI.

🔗 **Live Site:** [https://speakly-tahreem.surge.sh](https://speakly-tahreem.surge.sh)

---

## 📌 Features Overview

### 🏠 Home Page
- **Responsive Navbar** with:
  - Logo + Site name
  - Home, Membership, Notification icon
  - `Join Us` (Login) or Profile picture with dropdown (Dashboard, Logout)
- **Search functionality** by tags (backend implemented)
- **Available tags** section (from database)
- **Announcements** section (conditionally rendered)
- **Post List** (newest-first by default)
  - Post title, tags, author image, timestamp, vote counts, comment count
  - Sort by **popularity** (Upvotes - Downvotes)
  - **Pagination** (5 posts per page)

---

## 📝 Post Details
- Author image, name
- Title, description, tags, post time
- **Interactive elements**:
  - Upvote / Downvote
  - Comment section (login required)
  - **React Share** for sharing (e.g. Facebook/WhatsApp)
  - Multiple comments allowed per user

---

## 💳 Membership Page (Private)
- Integrated **Stripe** payment system
- Becomes Gold Member on successful payment
  - Can add **more than 5 posts**
  - **Gold Badge** is awarded

---

## 👤 User Dashboard (Private)
> **Dashboard Layout** with routes:

### 1. My Profile
- Shows:
  - Name, email, profile image
  - Badges:
    - 🥉 Bronze (for all registered users)
    - 🥇 Gold (for members)
  - 3 recent posts

### 2. Add Post
- **Form Fields:**
  - Author info, title, description, tag (via react-select), votes (default 0)
- **Post limit check:** 
  - If user has ≥5 posts (non-member), form is hidden
  - Show `Become a Member` button (redirects to Membership page)

### 3. My Posts
- **Tabular view** of all user posts:
  - Title, vote count, comment button, delete option
- Clicking **Comment** navigates to: `/comments/:postId`
  - Shows all comments
  - Add **feedback** from dropdown (3 messages)
  - Enable/disable Report button based on feedback
  - Long comments open in **modal** via “Read More”

---

## 🔐 Join Us (Auth Page)
- Login/Register toggle view
- **Social login** enabled (e.g. Google)
- Uses `react-hook-form` for form handling
- Default **Bronze badge** on registration

---

## 🛠️ Admin Dashboard (Private)
> **Admin Dashboard Layout** with routes:

### 1. Admin Profile
- Displays:
  - Name, image, email
  - Total site stats:
    - Posts, comments, users
    - **Pie chart** visualization (via Recharts)
- Add new tags form (saved in DB)

### 2. Manage Users
- Tabular list:
  - Username, email, membership status
  - **Make Admin** button
  - **Search by name** (server-side)
  - Pagination (10 users per page)

### 3. Make Announcement
- Form: author info, title, description
- Saved announcements visible on Home & Notification icon count

### 4. Reported Comments
- Shows all user-submitted **reports**
- Feedback, comment, user email, etc.
- Admin Actions:
  - **Delete comment**
  - **Ignore**
  - **Warn user (optional custom logic)**

---

## 🛡️ Security & Backend
- 🔐 **JWT** based authentication
  - Token stored in client after login (email/password or Google)
- All protected routes use:
  - Role-based checks (user/admin)
  - Membership validation (e.g. post limits)
- **MongoDB Aggregation Pipelines** used for:
  - Vote sorting
  - Popularity logic
  - Server-side search & filtering

---

## 📦 Tech Stack

### Frontend:
- React, React Router DOM
- TailwindCSS
- React Icons, React Select
- React Hook Form
- React Share
- Framer Motion
- SweetAlert2

### Backend:
- Node.js, Express
- MongoDB (with Aggregation Pipelines)
- JWT for auth
- Stripe for payments
- Firebase Authentication

---

## 👤 Author

### Tahreem Hossain
- 💻 MERN Stack Developer | Frontend Specialist  
- 🎓 BSc in Software Engineering, Daffodil International University  
- 🌍 Based in Bangladesh  
- 🔗 GitHub: [@TahReEm7](https://github.com/TahReEm7)  
- 🔗 LinkedIn: [Tahreem Hossain](https://www.linkedin.com/in/tahreemhossain-cr07/)  
- ✉️ Email: tahreemhossain0@gmail.com  

I'm passionate about building user-centric web apps with clean UI, intuitive UX, and full-stack functionality. Feel free to connect or collaborate!

