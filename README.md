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

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB 6+ (local or Atlas)
- Git

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/football_academy
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_SEED_EMAIL=admin@academy.com
ADMIN_SEED_PASSWORD=Admin@12345
```

Seed admin user:
```bash
node src/utils/seedAdmin.js
```

Start development server:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Start development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` with API requests proxied to `http://localhost:5000`.

## API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/news` | Get published news (paginated) |
| GET | `/api/events` | Get public events (paginated) |
| POST | `/api/registrations` | Submit player registration |

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin/Editor login |

### Admin (Requires JWT)
| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/api/registrations` | admin | List all registrations |
| PATCH | `/api/registrations/:id` | admin | Update registration status |
| GET | `/api/news/admin` | admin | List all news (incl. drafts) |
| POST | `/api/news` | admin, editor | Create news article |
| PATCH | `/api/news/:id` | admin, editor | Update news article |
| DELETE | `/api/news/:id` | admin | Delete news article |
| GET | `/api/events/admin` | admin | List all events |
| POST | `/api/events` | admin, editor | Create event |
| PATCH | `/api/events/:id` | admin, editor | Update event |
| DELETE | `/api/events/:id` | admin | Delete event |
| GET | `/api/users` | admin | List all users |
| POST | `/api/users` | admin | Create user |
| PATCH | `/api/users/:id` | admin | Update user |
| DELETE | `/api/users/:id` | admin | Delete user |

## Design System

The frontend uses a comprehensive CSS custom properties system defined in `src/index.css`:

### Colors
- **Primary**: Navy (`--primary-navy: #0a1628`)
- **Secondary**: Blue (`--secondary-blue: #1e3a8a`)
- **Accent**: Gold (`--accent-gold: #f59e0b`)
- **Semantic**: Success, Warning, Error, Info

### Spacing Scale
- `--space-1` through `--space-24` (4px base unit)

### Typography
- **Display**: Montserrat (headings, buttons)
- **Body**: Open Sans (paragraphs, forms)
- **Scale**: `--text-xs` through `--text-6xl`

### Components
- Buttons: Primary, Outline, Ghost, Danger variants
- Forms: Input groups, validation states, select/textarea
- Cards: Elevation levels, hover effects
- Badges: Semantic color variants
- Alerts: Success, Warning, Error, Info

### Utilities
- Layout: Container, Grid (12-col), Flexbox
- Spacing: Margin/padding shorthands
- Display, Position, Sizing, Borders, Shadows
- Responsive breakpoints: sm, md, lg, xl

## Key Implementation Details

### Registration Flow
1. **Step 1**: Personal Info (name, DOB, gender) - auto-calculates age
2. **Step 2**: Academy Selection (age group cards, position dropdown)
3. **Step 3**: Guardian Details (name, email, phone, experience, medical)

Features:
- Real-time field validation on blur
- Progress indicator with animated steps
- Keyboard navigation & focus trapping
- Accessible ARIA labels
- Server-side validation error mapping

### API Service Layer (`frontend/src/services/api.js`)
- Centralized fetch wrapper with error handling
- Automatic JWT token attachment
- 401 handling with redirect to login
- Type-safe response structure

### Backend Validation
- Express-validator middleware per route
- Custom validation messages
- Mongoose schema validation as backup
- Consistent error response format

### Security
- Helmet for security headers
- CORS restricted to frontend origin
- Rate limiting (100 req/15min general, 10 req/15min auth)
- JWT with 7-day expiry
- bcrypt password hashing (10 rounds)
- Input sanitization & validation

## Scripts

### Backend
```bash
npm run dev      # Development with nodemon
npm start        # Production
```

### Frontend
```bash
npm run dev      # Vite dev server with HMR
npm run build    # Production build
npm run preview  # Preview production build
```

## Environment Variables

### Backend (.env)
| Variable | Description | Required |
|----------|-------------|----------|
| NODE_ENV | Environment (development/production) | Yes |
| PORT | Server port (default: 5000) | Yes |
| MONGODB_URI | MongoDB connection string | Yes |
| JWT_SECRET | JWT signing secret (min 32 chars) | Yes |
| JWT_EXPIRES_IN | Token expiry (default: 7d) | No |
| CLIENT_URL | Frontend URL for CORS | Yes |
| ADMIN_SEED_EMAIL | Initial admin email | For seeding |
| ADMIN_SEED_PASSWORD | Initial admin password | For seeding |

## Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET` (generate with `openssl rand -base64 32`)
3. Configure MongoDB Atlas or production DB
4. Set `CLIENT_URL` to production frontend URL
5. Run behind reverse proxy (Nginx) with SSL

### Frontend
1. Run `npm run build` to generate `dist/`
2. Serve static files via Nginx or CDN
3. Configure SPA fallback to `index.html`
4. Set up API proxy to backend

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

Wisdom Academy Football
- Website: [wisdomacademyfootball.com](https://wisdomacademyfootball.com)
- Instagram: [@wisdomacademyfootball](https://instagram.com/wisdomacademyfootball)
- Facebook: [Wisdom Academy Football](https://facebook.com/wisdomacademyfootball)
- WhatsApp: +256 785 853 463