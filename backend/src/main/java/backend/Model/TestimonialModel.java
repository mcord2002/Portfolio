package backend.Model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "testimonials")
public class TestimonialModel {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String clientName;
    
    private String clientRole;
    
    @Column(columnDefinition = "TEXT", nullable = false)
    private String feedback;
    
    private String avatarUrl;
    
    private int rating = 5;
    
    private boolean active = true;
    
    @Column(updatable = false)
    private String createdAt;
    
    private String updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = java.time.LocalDateTime.now().toString();
        updatedAt = java.time.LocalDateTime.now().toString();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = java.time.LocalDateTime.now().toString();
    }
}
