# Authentication System

Complete JWT-based authentication integrated with MongoDB and Next.js App Router.

## Features

✅ **Email/Password Authentication**

- JWT tokens with 7-day expiration
- Secure password hashing with bcrypt (12 salt rounds)
- Session management via HTTP-only cookies

✅ **User Management**

- User favorites (crypto asset symbols)
- Free/Pro tier support
- Last login tracking

✅ **Protected Routes**

- Middleware-based route protection
- Automatic redirects (unauthenticated → login, authenticated → dashboard)
- Session verification on every request

✅ **Frontend Components**

- Login page with inline validation
- Signup page with password strength requirements
- Auth context for global user state
- Navigation with user info and logout

✅ **Backend APIs**

- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - Clear session
- `GET /api/auth/me` - Get current user
- `GET /api/user/favorites` - Get user favorites
- `POST /api/user/favorites` - Add favorite
- `DELETE /api/user/favorites?symbol=BTC` - Remove favorite

## Setup

1. **Environment Variables**

   ```bash
   cp .env.example .env.local
   ```

   Update `JWT_SECRET` with a secure random string.

2. **Install Dependencies**
   Already included in package.json:

   - `bcryptjs` - Password hashing
   - `jose` - JWT tokens (Next.js compatible)
   - `jsonwebtoken` - JWT utilities

3. **Database**
   The User schema is in `/lib/db/models/user.ts`:
   ```typescript
   interface User {
     _id: ObjectId;
     email: string;
     passwordHash: string;
     displayName: string;
     tier: "free" | "pro";
     favorites: string[]; // Asset symbols
     createdAt: Date;
     lastLoginAt: Date;
   }
   ```

## Usage

### Client-Side (React Components)

```tsx
"use client";
import { useAuth } from "@/lib/auth/auth-context";

function MyComponent() {
  const { user, login, logout, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!user) {
    return <button onClick={() => login(email, password)}>Login</button>;
  }

  return (
    <div>
      <p>Welcome {user.displayName}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Server-Side (Server Components & API Routes)

```typescript
import { requireAuth, getCurrentUserId } from "@/lib/auth/session";

// API Route - Require authentication
export async function GET() {
  const { userId, email } = await requireAuth(); // Throws if not authenticated
  // ... use userId
}

// Server Component - Optional authentication
export default async function Page() {
  const userId = await getCurrentUserId(); // Returns null if not authenticated

  if (!userId) {
    return <div>Please log in</div>;
  }

  // ... fetch user data
}
```

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

## Protected Routes

Middleware automatically protects:

- `/dashboard`
- `/favorites`
- `/profile`

Unauthenticated users are redirected to `/login`.
Authenticated users accessing `/login` or `/signup` are redirected to `/dashboard`.

## Security Features

- **HTTP-only cookies**: JWT tokens not accessible via JavaScript
- **Secure cookies**: HTTPS-only in production
- **SameSite cookies**: CSRF protection
- **Password hashing**: Bcrypt with 12 rounds
- **JWT expiration**: 7-day tokens
- **Email normalization**: Lowercase + trim

## File Structure

```
lib/
  auth/
    auth.ts              # Password hashing, JWT generation, validation
    session.ts           # Session management, cookie handling
    auth-context.tsx     # React context for client-side auth
  db/
    models/
      user.ts            # User schema and database operations

app/
  api/
    auth/
      login/route.ts     # Login endpoint
      signup/route.ts    # Signup endpoint
      logout/route.ts    # Logout endpoint
      me/route.ts        # Get current user
    user/
      favorites/route.ts # Manage favorites
  login/
    page.tsx            # Login form
  signup/
    page.tsx            # Signup form
  dashboard/
    page.tsx            # Protected dashboard

middleware.ts           # Route protection
```

## Testing the Flow

1. **Signup**: Visit `/signup`, create account
2. **Auto-login**: Redirected to `/dashboard` with session
3. **Navigation**: User name and logout button appear in nav
4. **Dashboard**: Shows personalized content and favorites
5. **Logout**: Clears session, redirects to home
6. **Protected Route**: Try accessing `/dashboard` → redirects to `/login`

## Design

Follows the dark theme with yellow/orange accents:

- Background: `#131316`
- Surface: `#1a1a1d`
- Text: `#e6e6e6`
- Primary: `#f8be2a` (yellow)
- Secondary: `#ff8b07` (orange)

All inputs, buttons, and error messages styled consistently with the app's palette.
