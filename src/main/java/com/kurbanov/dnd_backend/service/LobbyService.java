<<<<<<< HEAD
package com.kurbanov.dnd_backend.service;
=======
/*package com.kurbanov.dnd_backend.service;
>>>>>>> 9c7ca0e854550a594937b9d9c49367680b8c4c3e

import com.kurbanov.dnd_backend.dto.Lobby;
import com.kurbanov.dnd_backend.dto.LobbyPlayer;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class LobbyService {
    private final Map<String, Lobby> lobbies = new ConcurrentHashMap<>();

    public Lobby createLobby(LobbyPlayer dm, String dmName) {
        String code = UUID.randomUUID().toString().substring(0,6).toUpperCase();
        while (!lobbies.containsKey(code)) {
            code = UUID.randomUUID().toString().substring(0,6).toUpperCase();
        }
        Lobby lobby = new Lobby();
        dm.setUsername(dmName);
        lobby.setDm(dm);
        lobby.setRoomCode(code);
        lobbies.put(code, lobby);
        return lobby;
    }

<<<<<<< HEAD
    public Lobby joinLobby(String roomCode, LobbyPlayer player) {
=======
        public Lobby joinLobby(String roomCode, LobbyPlayer player) {
>>>>>>> 9c7ca0e854550a594937b9d9c49367680b8c4c3e
        if (lobbies.get(roomCode.toUpperCase()) == null) {
            throw new RuntimeException("Комнаты по такому коду не существует");
        } else if (lobbies.containsKey(roomCode)){

        }
    }
}
<<<<<<< HEAD

=======
*/
>>>>>>> 9c7ca0e854550a594937b9d9c49367680b8c4c3e
