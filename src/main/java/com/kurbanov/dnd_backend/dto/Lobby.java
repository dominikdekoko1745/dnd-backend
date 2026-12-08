package com.kurbanov.dnd_backend.dto;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class Lobby {
    private List<LobbyPlayer> players = new CopyOnWriteArrayList<>();
    private String roomCode;
    private LobbyPlayer dm;

    public Lobby() {}

    public List<LobbyPlayer> getPlayers() {
        return players;
    }

    public void setPlayers(List<LobbyPlayer> players) {
        this.players = players;
    }

    public String getRoomCode() {
        return roomCode;
    }

    public void setRoomCode(String roomCode) {
        this.roomCode = roomCode;
    }

    public LobbyPlayer getDm() {
        return dm;
    }

    public void setDm(LobbyPlayer dm) {
        this.dm = dm;
    }
}
