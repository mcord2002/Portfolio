package backend.Repository;

import backend.Model.MessageModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<MessageModel, Long> {
    List<MessageModel> findByIsReadFalse();
    List<MessageModel> findAllByOrderByCreatedAtDesc();
    long countByIsReadFalse();
}
