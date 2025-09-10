# Admin Panel Documentation

## Overview
The admin panel allows you to view and manage survey responses submitted through the FinEx Education survey form.

## Access
- **URL**: `http://localhost:3000/admin`
- **Login**: `http://localhost:3000/admin/login`
- **Dashboard**: `http://localhost:3000/admin/dashboard`

## Features

### 1. Authentication
- Secure login with username and password
- Token-based authentication
- Automatic logout on token expiration
- Protected routes with middleware

### 2. Dashboard
- View all survey responses
- Real-time data display
- Human-readable field mapping
- Response count and statistics
- Refresh functionality
- Responsive design

### 3. Data Display
The dashboard displays survey responses with properly mapped field values:

#### Age Range Mapping
- `15-18` → "15-18 - harakatni erta boshlaganlar"
- `19-23` → "19-23 - o'sish va o'zgarish davri"
- `24-30` → "24-30 - maqsadlari aniq va xarakati kuchli"

#### Online Learning Mapping
- `yes_easily` → "Ha, bemalol!"
- `offline_preferred_but_online_ok` → "Menga offline qulay, lekin onlineda ham o'qiy olaman"
- `offline_only` → "Menga faqat offline qulay"

#### Contact Time Mapping
- `before_lunch` → "Tushlikgacha"
- `after_lunch` → "Tushlikdan keyin"

#### Learning Readiness Mapping
- `start_today` → "Bugunoq - ortga yo'l yo'q, boshlayman!"
- `this_week` → "Shu hafta - o'ylayabman, lekin reja tayyor"
- `not_sure_but_need_to_learn` → "Aniq emas - lekin o'rganishim kerak"
- `interested_but_no_motivation` → "Qiziqish bor - motivatsiya yo'q..."

#### Income Expectation Mapping
- `300-400` → "300-400$ - tajribangiz kamroq lekin motivatsiya berib turadi"
- `500-600` → "500-600$ - o'zini oqlaydigan"
- `700-800` → "700-800$ - haqiqiy expertning daromadi!"

## API Integration

### Backend Endpoints
- **Login**: `POST https://api.pro-axmedov.uz/login`
- **Get Responses**: `GET https://api.pro-axmedov.uz/survey/responses`

### Authentication Flow
1. User enters username and password
2. Frontend sends credentials to `/login` endpoint
3. Backend returns JWT token on successful authentication
4. Token is stored in localStorage and used for subsequent requests
5. All API requests include `Authorization: Bearer <token>` header

### Data Flow
1. Survey responses are submitted to `/survey/submit`
2. Admin panel fetches responses from `/survey/responses`
3. Field values are mapped to human-readable labels
4. Data is displayed in a user-friendly format

## Security Features
- Protected admin routes
- Token-based authentication
- Automatic token validation
- Secure logout functionality
- CORS protection

## Usage Instructions

### 1. Access Admin Panel
1. Navigate to `http://localhost:3000/admin`
2. You'll be redirected to the login page if not authenticated

### 2. Login
1. Enter your admin username and password
2. Click "Sign In"
3. You'll be redirected to the dashboard on successful login

### 3. View Responses
1. The dashboard displays all survey responses
2. Each response shows:
   - User's full name and phone number
   - Submission timestamp
   - All survey answers in readable format
   - IP address and user agent

### 4. Refresh Data
1. Click the "Refresh" button to fetch latest responses
2. Data updates automatically

### 5. Logout
1. Click the "Logout" button in the top-right corner
2. You'll be redirected to the login page

## Technical Details

### File Structure
```
app/
├── admin/
│   ├── page.tsx          # Admin index (redirects)
│   ├── login/
│   │   └── page.tsx      # Login page
│   └── dashboard/
│       └── page.tsx      # Dashboard page
contexts/
└── AuthContext.tsx       # Authentication context
middleware.ts             # Route protection
```

### Dependencies
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Common Issues
1. **Login fails**: Check backend server is running on port 5000
2. **No data displayed**: Verify API endpoints are working
3. **Token expired**: Logout and login again
4. **CORS errors**: Ensure backend allows frontend origin

### Development
- Make sure backend server is running: `npm run dev` (port 5000)
- Make sure frontend server is running: `npm run dev` (port 3000)
- Check browser console for errors
- Verify network requests in DevTools

## Support
For technical support or questions about the admin panel, please contact the development team.
