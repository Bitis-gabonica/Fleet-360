package com.fleet360.api.repository.specs;

import com.fleet360.api.entity.Alert;
import com.fleet360.api.entity.Alert.AlertType;
import com.fleet360.api.entity.Alert.Severity;
import jakarta.persistence.criteria.JoinType;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;

public final class AlertSpecifications {

    private AlertSpecifications() {}

    public static Specification<Alert> organizationIs(String orgId) {
        return (root, q, cb) -> cb.equal(root.get("organizationId"), orgId);
    }

    public static Specification<Alert> notArchived() {
        return (root, q, cb) -> cb.isFalse(root.get("archived"));
    }

    public static Specification<Alert> vehicleIdIs(Long vehicleId) {
        return (root, q, cb) -> vehicleId == null ? cb.conjunction()
                : cb.equal(root.join("vehicle", JoinType.INNER).get("id"), vehicleId);
    }

    public static Specification<Alert> typeIs(AlertType type) {
        return (root, q, cb) -> type == null ? cb.conjunction() : cb.equal(root.get("type"), type);
    }

    public static Specification<Alert> severityIs(Severity severity) {
        return (root, q, cb) -> severity == null ? cb.conjunction() : cb.equal(root.get("severity"), severity);
    }

    public static Specification<Alert> resolvedIs(Boolean resolved) {
        return (root, q, cb) -> resolved == null ? cb.conjunction()
                : (resolved ? cb.isTrue(root.get("resolved")) : cb.isFalse(root.get("resolved")));
    }

    public static Specification<Alert> createdBetween(LocalDateTime from, LocalDateTime to) {
        return (root, q, cb) -> {
            if (from == null && to == null) return cb.conjunction();
            if (from != null && to != null) return cb.between(root.get("createdAt"), from, to);
            if (from != null) return cb.greaterThanOrEqualTo(root.get("createdAt"), from);
            return cb.lessThanOrEqualTo(root.get("createdAt"), to);
        };
    }

    public static Specification<Alert> searchText(String term) {
        return (root, q, cb) -> {
            if (term == null || term.isBlank()) return cb.conjunction();
            String like = "%" + term.toLowerCase() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("title")), like),
                    cb.like(cb.lower(root.get("description")), like),
                    cb.like(cb.lower(root.get("locationText")), like),
                    cb.like(cb.lower(root.get("valueDetected")), like),
                    cb.like(cb.lower(root.get("limitValue")), like),
                    cb.like(cb.lower(root.get("durationText")), like)
            );
        };
    }
}
