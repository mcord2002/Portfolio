package backend.Controller;

import backend.Model.MessageModel;
import backend.Repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = "http://localhost:3000")
public class MessageController {

    @Autowired
    private MessageRepository messageRepository;

    // Submit contact form (public)
    @PostMapping
    public ResponseEntity<?> submitMessage(@RequestBody MessageModel message) {
        try {
            MessageModel savedMessage = messageRepository.save(message);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("success", true, "message", "Message sent successfully!"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error sending message: " + e.getMessage()));
        }
    }

    // Get all messages (admin only)
    @GetMapping
    public ResponseEntity<List<MessageModel>> getAllMessages() {
        try {
            List<MessageModel> messages = messageRepository.findAllByOrderByCreatedAtDesc();
            return ResponseEntity.ok(messages);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Get unread messages count (admin)
    @GetMapping("/unread/count")
    public ResponseEntity<?> getUnreadCount() {
        try {
            long count = messageRepository.countByIsReadFalse();
            return ResponseEntity.ok(Map.of("count", count));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error fetching count"));
        }
    }

    // Mark as read (admin only)
    @PutMapping("/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {
        try {
            Optional<MessageModel> messageOpt = messageRepository.findById(id);
            if (messageOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Message not found"));
            }
            
            MessageModel message = messageOpt.get();
            message.setRead(true);
            messageRepository.save(message);
            
            return ResponseEntity.ok(Map.of("success", true, "message", "Marked as read"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error updating message: " + e.getMessage()));
        }
    }

    // Delete message (admin only)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMessage(@PathVariable Long id) {
        try {
            if (!messageRepository.existsById(id)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Message not found"));
            }
            
            messageRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Message deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error deleting message: " + e.getMessage()));
        }
    }
}
