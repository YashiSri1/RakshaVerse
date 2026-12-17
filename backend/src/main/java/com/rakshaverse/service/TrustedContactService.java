package com.rakshaverse.service;

import com.rakshaverse.dto.TrustedContactRequest;
import com.rakshaverse.dto.TrustedContactResponse;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.TrustedContact;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.TrustedContactRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TrustedContactService {

    private final TrustedContactRepository contactRepository;
    private final UserService userService;

    public TrustedContactService(TrustedContactRepository contactRepository, UserService userService) {
        this.contactRepository = contactRepository;
        this.userService = userService;
    }

    @Transactional(readOnly = true)
    public List<TrustedContactResponse> listForUser(String email) {
        User user = userService.findByEmailOrThrow(email);
        return contactRepository.findByUserIdOrderByPriorityOrderAscCreatedAtAsc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public TrustedContactResponse create(String email, TrustedContactRequest request) {
        User user = userService.findByEmailOrThrow(email);
        TrustedContact contact = new TrustedContact();
        contact.setUser(user);
        contact.setContactName(request.contactName().trim());
        contact.setPhone(request.phone().trim());
        contact.setRelationship(request.relationship().trim());
        contact.setPriorityOrder(request.priorityOrder() != null ? request.priorityOrder() : 1);

        return toResponse(contactRepository.save(contact));
    }

    @Transactional
    public TrustedContactResponse update(String email, Long contactId, TrustedContactRequest request) {
        User user = userService.findByEmailOrThrow(email);
        TrustedContact contact = findOwnedContact(contactId, user.getId());
        contact.setContactName(request.contactName().trim());
        contact.setPhone(request.phone().trim());
        contact.setRelationship(request.relationship().trim());
        if (request.priorityOrder() != null) {
            contact.setPriorityOrder(request.priorityOrder());
        }
        return toResponse(contactRepository.save(contact));
    }

    @Transactional
    public void delete(String email, Long contactId) {
        User user = userService.findByEmailOrThrow(email);
        TrustedContact contact = findOwnedContact(contactId, user.getId());
        contactRepository.delete(contact);
    }

    public TrustedContact findOwnedContact(Long contactId, Long userId) {
        return contactRepository.findByIdAndUserId(contactId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Trusted contact not found"));
    }

    private TrustedContactResponse toResponse(TrustedContact contact) {
        return new TrustedContactResponse(
                contact.getId(),
                contact.getUser().getId(),
                contact.getContactName(),
                contact.getPhone(),
                contact.getRelationship(),
                contact.getPriorityOrder(),
                contact.getCreatedAt()
        );
    }
}
