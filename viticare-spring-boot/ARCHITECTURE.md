# VitiCare Spring Boot - Architecture Documentation

## Overview

This project follows a **layered architecture** pattern with clear separation of concerns, following industry best practices for enterprise-level Spring Boot applications.

## Architecture Layers

```
┌─────────────────────────────────────────┐
│         Controller Layer                 │
│  (REST API Endpoints)                    │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         Service Interface                │
│  (Business Logic Contracts)             │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         Service Implementation           │
│  (Business Logic Implementation)         │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         Repository Layer                 │
│  (Data Access with Custom Queries)       │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         Database (PostgreSQL)            │
└─────────────────────────────────────────┘
```

## Package Structure

```
com.viticare
├── controller/          # REST Controllers
│   ├── AuthController
│   ├── UserController
│   ├── BookingController
│   ├── SlotController
│   └── PaymentController
│
├── service/             # Service Interfaces
│   ├── AuthService
│   ├── UserService
│   ├── BookingService
│   ├── SlotService
│   ├── PaymentService
│   └── EmailService
│
├── service/impl/        # Service Implementations
│   ├── AuthServiceImpl
│   ├── UserServiceImpl
│   ├── BookingServiceImpl
│   ├── SlotServiceImpl
│   ├── PaymentServiceImpl
│   └── EmailServiceImpl
│
├── repository/          # Data Access Layer
│   ├── UserRepository
│   ├── BookingRepository
│   └── SlotRepository
│
├── entity/              # JPA Entities
│   ├── User
│   ├── Booking
│   └── Slot
│
├── dto/                 # Data Transfer Objects
│   ├── request/         # Request DTOs
│   ├── response/         # Response DTOs
│   └── projection/      # DTO Projections for Queries
│
├── exception/           # Exception Handling
│   ├── ResourceNotFoundException
│   ├── BadRequestException
│   └── GlobalExceptionHandler
│
├── security/            # Security Configuration
│   ├── SecurityConfig
│   ├── JwtAuthenticationFilter
│   └── UserDetailsServiceImpl
│
└── config/              # Configuration Classes
    └── JwtUtil
```

## Data Flow

### Request Flow

1. **Client** → Sends HTTP Request
2. **Controller** → Receives request, validates DTOs
3. **Service Interface** → Defines contract
4. **Service Implementation** → Executes business logic
5. **Repository** → Executes custom queries with projections
6. **Database** → Returns data
7. **Response DTO** → Maps entity/projection to response
8. **Controller** → Returns standardized ApiResponse

### Example: Get User Bookings

```
GET /api/bookings/my-bookings
    ↓
BookingController.getUserBookings()
    ↓
BookingService.getUserBookings(userId)
    ↓
BookingServiceImpl.getUserBookings()
    ↓
BookingRepository.findBookingProjectionsByUserId()
    ↓ (Custom JPQL Query with Projection)
    ↓
Database Query Execution
    ↓
BookingProjection (DTO Projection)
    ↓
BookingResponse (Response DTO)
    ↓
ApiResponse<BookingResponse>
    ↓
JSON Response to Client
```

## Key Design Patterns

### 1. **Service Interface Pattern**
- All services have interfaces
- Controllers depend on interfaces, not implementations
- Enables easy testing and mocking
- Follows Dependency Inversion Principle

### 2. **DTO Pattern**
- **Request DTOs**: Validate incoming data
- **Response DTOs**: Control what data is exposed
- **Projection DTOs**: Optimize database queries

### 3. **Repository Pattern with Custom Queries**
- Uses Spring Data JPA
- Custom JPQL queries for complex operations
- DTO projections to fetch only required fields
- Reduces N+1 query problems

### 4. **Exception Handling Pattern**
- Custom exceptions (ResourceNotFoundException, BadRequestException)
- Global exception handler
- Standardized error responses

### 5. **Builder Pattern**
- Used in DTOs for object construction
- Improves readability and maintainability

## Custom Queries & DTO Projections

### Why Use Projections?

1. **Performance**: Fetch only required fields
2. **Security**: Don't expose sensitive data
3. **Optimization**: Reduce memory usage
4. **Flexibility**: Customize response structure

### Example Projection Query

```java
@Query("SELECT b.id as id, b.user.id as userId, b.user.name as userName, " +
       "b.user.email as userEmail, b.date as date, b.time as time " +
       "FROM Booking b WHERE b.user.id = :userId")
List<BookingProjection> findBookingProjectionsByUserId(@Param("userId") Long userId);
```

## Security Architecture

- **Spring Security** with JWT authentication
- **Role-based access control** (RBAC)
- **Method-level security** using `@PreAuthorize`
- **JWT Filter** for token validation

## Transaction Management

- `@Transactional` on service methods
- Ensures data consistency
- Automatic rollback on exceptions

## Best Practices Implemented

1. ✅ **Separation of Concerns**: Each layer has a single responsibility
2. ✅ **Dependency Injection**: Constructor injection with Lombok
3. ✅ **Validation**: Jakarta Validation on DTOs
4. ✅ **Error Handling**: Centralized exception handling
5. ✅ **Custom Queries**: Optimized database access
6. ✅ **DTO Projections**: Efficient data fetching
7. ✅ **Interface-based Design**: Loose coupling
8. ✅ **Standardized Responses**: Consistent API responses

## Technology Stack

- **Java 17**
- **Spring Boot 3.2.0**
- **PostgreSQL** (via JPA/Hibernate)
- **Spring Security** (JWT)
- **Lombok** (Reduces boilerplate)
- **Jakarta Validation**

## Testing Strategy

- **Unit Tests**: Service implementations
- **Integration Tests**: Repository layer
- **Controller Tests**: API endpoints
- **Mocking**: Service interfaces for testing

## Future Enhancements

1. Add caching layer (Redis)
2. Implement pagination
3. Add API versioning
4. Implement rate limiting
5. Add comprehensive logging
6. Implement audit trails

