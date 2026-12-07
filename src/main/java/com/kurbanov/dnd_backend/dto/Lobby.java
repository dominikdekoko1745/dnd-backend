package com.kurbanov.dnd_backend.dto;

import jakarta.persistence.*;
import com.kurbanov.dnd_backend.model.User;
import com.kurbanov.dnd_backend.model.LobbyPLayer;

public class Lobby {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private LobbyPlayer player;

    private String roomCode;
    private


}
