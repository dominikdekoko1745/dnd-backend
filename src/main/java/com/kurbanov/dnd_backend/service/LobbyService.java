package com.kurbanov.dnd_backend.service;

import com.kurbanov.dnd_backend.dto.Lobby;
import com.kurbanov.dnd_backend.dto.LobbyPlayer;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class LobbyService {
    private final Map<String, Lobby> lobbies = new ConcurrentHashMap<>();

    public Map<String, Lobby> createLobby(LobbyPlayer dmId, String dmName) {

    }
}
