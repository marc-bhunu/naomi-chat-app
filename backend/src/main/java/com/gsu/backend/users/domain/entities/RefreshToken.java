package com.gsu.backend.users.domain.entities;


import jakarta.persistence.*;
import lombok.*;

import java.util.Date;
import java.util.UUID;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "refresh_tokens")
public class RefreshToken {
    @Id
    @Column(nullable = false, name = "refresh_token_id")
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID refreshTokenId;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String token;

    @Column(nullable = false, name = "expiry_date")
    private Date expiryDate;

    @Column(nullable = false, name = "revoked")
    private boolean revoked;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}
