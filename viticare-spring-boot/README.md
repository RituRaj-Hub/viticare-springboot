# VitiCare Spring Boot Backend

Spring Boot backend for VitiCare application migrated from Node.js/Express to Spring Boot with Java 21 and PostgreSQL.

## Tech Stack

- **Java 21**
- **Spring Boot 3.2.0**
- **PostgreSQL** (replacing MongoDB)
- **Spring Data JPA / Hibernate**
- **Spring Security** with JWT
- **Razorpay** Payment Integration
- **JavaMail** for Email Service

## Project Structure

```
viticare-spring-boot/
├── src/
│   ├── main/
│   │   ├── java/com/viticare/
│   │   │   ├── entity/          # JPA Entities (User, Booking, Slot)
│   │   │   ├── repository/      # JPA Repositories
│   │   │   ├── dto/             # Data Transfer Objects
│   │   │   ├── service/          # Business Logic
│   │   │   ├── controller/       # REST Controllers
│   │   │   ├── security/         # Security Configuration
│   │   │   ├── config/           # Configuration Classes
│   │   │   └── VitiCareApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
└── pom.xml
```

## Setup Instructions

### 1. Prerequisites

- Java 21 JDK
- Maven 3.8+
- PostgreSQL 14+

### 2. Database Setup

```sql
CREATE DATABASE viticare;
```

### 3. Configuration

Update `src/main/resources/application.properties`:

```properties
# PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/viticare
spring.datasource.username=your_username
spring.datasource.password=your_password

# JWT
jwt.secret=your_jwt_secret_key
jwt.expiration=604800000

# Email
spring.mail.username=your_email@gmail.com
spring.mail.password=your_app_password

# Razorpay
razorpay.key.id=your_razorpay_key_id
razorpay.key.secret=your_razorpay_key_secret
```

### 4. Build and Run

```bash
# Build
mvn clean install

# Run
mvn spring-boot:run
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `GET /api/users/stats` - Get user statistics
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Bookings
- `POST /api/bookings` - Create booking
- `POST /api/bookings/confirm-payment` - Confirm payment
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings/mentor-bookings` - Get mentor bookings
- `GET /api/bookings/all` - Get all bookings (admin)
- `PUT /api/bookings/{id}` - Update booking (admin)
- `DELETE /api/bookings/{id}` - Delete booking (admin)

### Slots
- `GET /api/slots/available` - Get available slots
- `GET /api/slots/{id}` - Get slot by ID
- `GET /api/slots/all` - Get all slots (admin)
- `GET /api/slots/mentor/my-slots` - Get mentor slots
- `POST /api/slots` - Create slot (mentor/admin)
- `PUT /api/slots/{id}` - Update slot (mentor/admin)
- `DELETE /api/slots/{id}` - Delete slot (admin)

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

## Migration Notes

### Key Changes from Node.js:

1. **Database**: MongoDB → PostgreSQL with JPA/Hibernate
2. **ORM**: Mongoose → Spring Data JPA
3. **Authentication**: JWT middleware → Spring Security with JWT Filter
4. **Validation**: express-validator → Jakarta Validation
5. **Password Hashing**: bcryptjs → BCryptPasswordEncoder
6. **Email**: nodemailer → JavaMailSender

### Entity Mapping:

- `User` entity with `Role` enum (CLIENT, MENTOR, ADMIN)
- `Booking` entity with relationships to User and Slot
- `Slot` entity with relationship to User (mentor)

## Development

The application uses Hibernate's `ddl-auto=update` which will automatically create/update database tables on startup.

## Testing

```bash
mvn test
```

## Production Deployment

1. Set `spring.jpa.hibernate.ddl-auto=validate` in production
2. Use environment variables for sensitive configuration
3. Configure proper CORS origins
4. Use strong JWT secret

