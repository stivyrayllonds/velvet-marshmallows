# Velvet Marshmallows

### Warm Drinks • Sweet Moments • A Little Everyday Magic

A modern, responsive coffee shop website featuring user authentication, personalized loyalty cards, purchase history and a reward management system.

## About the Project

**Velvet Marshmallows** is a multi-page coffee shop website created as a full-stack learning and portfolio project.

The project combines an elegant visual design with interactive functionality, user account management and a personalized loyalty program.

The visual identity is built around soft mint tones, warm beige shades and elegant typography, creating a cozy and welcoming coffee shop atmosphere.

Special attention was given not only to the user interface but also to authentication, database management, access control and server-side business logic.

## Features

### Customer Experience

- Responsive multi-page website
- Home page with coffee shop information
- Interactive drinks menu with photos, descriptions and prices
- Mobile-friendly navigation
- User registration and login
- Email confirmation
- Password recovery and password updates
- Personal user profiles
- Profile information editing
- Individual loyalty cards
- Real-time points balance from the database
- Purchase and transaction history
- Redeemed rewards history
- Reward redemption system

### Loyalty Program

- Earn 1 point for every full euro spent.
- Redeem 300 points for a €5 discount.
- Individual points balance for each registered user.
- Purchase and redemption records stored in the database.
- Duplicate order references are rejected.
- Server-side validation of point transactions.

### Staff Dashboard

- Protected staff-only access
- Customer search by email
- Award loyalty points for purchases
- Unique order reference validation
- Customer directory
- Search customers by name or email
- Detailed customer profiles
- Purchase statistics and transaction history
- Redeemed rewards overview

## Technologies

### Frontend
- HTML5
- CSS3
- JavaScript
- Google Fonts

### Backend & Database
- Supabase Authentication
- Supabase PostgreSQL
- Row Level Security (RLS)
- PostgreSQL Functions (RPC)

### Development Tools
- Visual Studio Code
- GitHub
- Netlify

## Security

The project includes several security mechanisms:

- Supabase-based user authentication
- Row Level Security for database tables
- Individual access to customer data
- Role-based access for staff members
- Server-side validation of loyalty transactions
- Protected reward redemption
- Duplicate order prevention
- Restricted access to staff functionality

## Project Structure

```text
velvet-marshmallows/
│
├── index.html
├── menu.html
├── rewards.html
├── login.html
├── register.html
├── reset-password.html
├── update-password.html
├── staff.html
│
├── style.css
├── script.js
├── supabase.js
├── auth.js
├── profile.js
├── history.js
├── redeem.js
├── my-rewards.js
├── rewards-auth.js
├── staff-auth.js
├── staff-panel.js
├── customers.js
├── customer-details.js
├── account-link.js
├── staff-link.js
│
└── images/
```

## What I Learned

This project helped me develop practical skills in:

- Building multi-page websites from scratch
- Creating responsive layouts with HTML and CSS
- Developing interactive interfaces with JavaScript
- Implementing user authentication
- Working with relational databases
- Integrating Supabase into frontend projects
- Configuring Row Level Security policies
- Creating server-side PostgreSQL functions
- Implementing loyalty points and reward redemption
- Building protected staff dashboards
- Managing project files with GitHub
- Preparing websites for deployment

## Project Preview

![Velvet Marshmallows — Website Preview](./velvet-marshmallows-preview.png)

## Live Demo

**[You can view the website by clicking on this message.](https://velvet-marsh.netlify.app/)**

## Disclaimer

Velvet Marshmallows is an educational portfolio project. The coffee shop name, address, prices, reviews and contact details are fictional and are used for demonstration purposes only.

---

**Velvet Marshmallows © 2026**
