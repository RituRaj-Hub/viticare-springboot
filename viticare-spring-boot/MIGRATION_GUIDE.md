# Migration Guide: Node.js/Express to Spring Boot

## Overview

This guide helps you migrate from the Node.js/Express backend to the new Spring Boot backend with PostgreSQL.

## Key Differences

### 1. Database Migration: MongoDB → PostgreSQL

**Before (MongoDB):**
```javascript
const user = await User.findOne({ email });
```

**After (PostgreSQL/JPA):**
```java
Optional<User> user = userRepository.findByEmail(email);
```

### 2. Entity Models

**Before (Mongoose Schema):**
```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true }
});
```

**After (JPA Entity):**
```java
@Entity
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false, unique = true)
    private String email;
}
```

### 3. Authentication

**Before (Express Middleware):**
```javascript
export const protect = async (req, res, next) => {
  const token = req.headers.authorization.split(' ')[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.id);
  next();
};
```

**After (Spring Security Filter):**
```java
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    // Automatically handles JWT validation and sets SecurityContext
}
```

### 4. Controllers

**Before (Express Routes):**
```javascript
router.post('/register', register);
```

**After (Spring REST Controller):**
```java
@PostMapping("/register")
public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
    // ...
}
```

## Data Migration Steps

### Step 1: Export MongoDB Data

```bash
# Export users
mongoexport --db viticare --collection users --out users.json

# Export bookings
mongoexport --db viticare --collection bookings --out bookings.json

# Export slots
mongoexport --db viticare --collection slots --out slots.json
```

### Step 2: Transform Data Format

MongoDB uses `_id` (ObjectId), PostgreSQL uses `id` (Long/Serial).

You'll need to:
1. Convert ObjectId to Long (or use a mapping table)
2. Update foreign key references
3. Convert date formats

### Step 3: Import to PostgreSQL

Create a migration script or use Spring Boot's data initialization.

## API Compatibility

The Spring Boot API maintains the same endpoints and request/response formats as the Node.js version for seamless frontend integration.

## Running Both Servers

During migration, you can run both servers:
- Node.js: `http://localhost:5000` (existing)
- Spring Boot: `http://localhost:8080` (new)

Update frontend API URL when ready to switch.

