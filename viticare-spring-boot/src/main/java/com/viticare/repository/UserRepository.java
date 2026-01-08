package com.viticare.repository;

import com.viticare.entity.User;
import com.viticare.dto.projection.UserProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmail(String email);
    
    boolean existsByEmail(String email);
    
    long countByRole(User.Role role);
    
    @Query("SELECT u.id as id, u.name as name, u.email as email, u.phone as phone, " +
           "u.city as city, u.role as role FROM User u WHERE u.id = :id")
    Optional<UserProjection> findUserProjectionById(@Param("id") Long id);
    
    @Query("SELECT u.id as id, u.name as name, u.email as email, u.phone as phone, " +
           "u.city as city, u.role as role FROM User u ORDER BY u.createdAt DESC")
    List<UserProjection> findAllUserProjections();
    
    @Query("SELECT u.id as id, u.name as name, u.email as email, u.phone as phone, " +
           "u.city as city, u.role as role FROM User u WHERE u.role = :role ORDER BY u.createdAt DESC")
    List<UserProjection> findUserProjectionsByRole(@Param("role") User.Role role);
    
    @Query("SELECT u FROM User u WHERE u.email = :email")
    Optional<User> findUserWithPasswordByEmail(@Param("email") String email);
}
