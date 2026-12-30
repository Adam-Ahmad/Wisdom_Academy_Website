# Wisdom Academy Football (W.A.F) - Official Website & Admin Portal

A modern, full-stack web application for Wisdom Academy Football, featuring a responsive public website for players & parents, and a secure, JWT-protected admin dashboard for managing registrations, news, events, and media.

## Features

### Public Website
- **Responsive Homepage**: Hero section with parallax background, animated CTA buttons
- **Mission/Vision/Values**: Interactive cards with hover effects
- **Development Tiers**: Team cards with image zoom animations
- **News & Events**: Dynamic content fetched from API with category filtering
- **Player Registration**: 3-step modal wizard with real-time validation
- **Contact Form**: Styled form with map placeholder
- **Newsletter Subscription**: Footer signup with success feedback
- **Social Integration**: Instagram, Facebook, WhatsApp links

### Admin Dashboard (Protected Routes)
- **JWT Authentication**: Secure login with role-based access control (Admin/Editor)
- **Analytics Overview**: Total players, pending registrations, gallery stats
- **Registration Manager**: View, filter, search, approve/reject player applications
- **News & Events CRUD**: Create, publish, and delete articles/events
- **Media Gallery**: Drag-and-drop image/video upload with preview & delete
- **Responsive UI**: Collapsible sidebar, mobile-friendly layout, toast notifications

### Technical Features
- **Modern Architecture**: Clean separation of concerns, service layer pattern
- **Design System**: Comprehensive CSS custom properties for consistent theming
- **Accessibility**: ARIA labels, focus management, reduced motion support
- **Form Validation**: Client & server-side validation with user-friendly errors
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Performance**: Optimized animations, lazy loading ready, code splitting

## Tech Stack

### Frontend
- **Framework**: Vue.js 3 (Composition API) with Vite
- **Styling**: Custom CSS Design System (CSS Custom Properties)
- **Icons**: Font Awesome 6
- **Fonts**: Montserrat (display), Open Sans (body) via Google Fonts
- **Build Tool**: Vite with HMR

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken) + bcryptjs
- **Validation**: express-validator with custom middleware
- **Security**: Helmet, CORS, Rate Limiting (express-rate-limit)
- **Logging**: Morgan (dev)
- **File Uploads**: Multer (for admin gallery)
- **Dev Tools**: Nodemon, dotenv

## Project Structure

```
wisdom-academy-football/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── controllers/
│   │   │   └── authController.js     # Authentication logic
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js     # JWT protection & RBAC
│   │   │   ├── errorMiddleware.js    # Global error handler
│   │   │   └── validationMiddleware.js # Request validation
│   │   ├── models/
│   │   │   ├── User.js               # Admin/Editor users
│   │   │   ├── Registration.js       # Player registrations
│   │   │   ├── News.js               # News articles
│   │   │   └── Event.js              # Events & tournaments
│   │   ├── routes/
│   │   │   ├── authRoutes.js         # POST /api/auth/login
│   │   │   ├── registrationRoutes.js # Registrations CRUD
│   │   │   ├── newsRoutes.js         # News CRUD
│   │   │   ├── eventRoutes.js        # Events CRUD
│   │   │   └── userRoutes.js         # User management (admin)
│   │   ├── utils/
│   │   │   └── seedAdmin.js          # Admin user seeder
│   │   └── app.js                    # Express app configuration
│   ├── uploads/                      # Multer upload directory
│   ├── .env                          # Environment variables
│   ├── package.json
│   └── server.js                     # Entry point
│
├── frontend/
│   ├── public/                       # Static assets
│   │   ├── icons/
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.vue            # Responsive navigation
│   │   │   ├── HeroSection.vue       # Landing hero
│   │   │   ├── ResultsTicker.vue     # Animated match results
│   │   │   ├── AboutSection.vue      # Mission/Vision/Values
│   │   │   ├── TeamsSection.vue      # Development tiers
│   │   │   ├── NewsSection.vue       # Dynamic news feed
│   │   │   ├── EventsSection.vue     # Upcoming events
│   │   │   ├── PartnersSection.vue   # Sponsors/partners
│   │   │   ├── ContactSection.vue    # Contact form & map
│   │   │   └── RegistrationForm.vue  # 3-step registration wizard
│   │   ├── services/
│   │   │   └── api.js                # API service layer
│   │   ├── App.vue                   # Root component
│   │   ├── main.js                   # Vue app entry
│   │   └── index.css                 # Design system & global styles
│   ├── index.html
│   ├── vite.config.js                # Vite config with API proxy
│   ├── package.json
│   └── jsconfig.json
│
├── .gitignore
└── README.md
```

## Contact

Wisdom Academy Football
- Website: [wisdomacademyfootball.com](https://wisdomacademyfootball.com)
- Instagram: [@wisdomacademyfootball](https://instagram.com/wisdomacademyfootball)
- Facebook: [Wisdom Academy Football](https://facebook.com/wisdomacademyfootball)
- WhatsApp: +256 785 853 463
