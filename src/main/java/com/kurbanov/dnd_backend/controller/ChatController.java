package com.kurbanov.dnd_backend.controller;

import com.kurbanov.dnd_backend.dto.ChatMessage;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {
    @MessageMapping("/lobby/{roomCode}/chat")
    @SendTo("/topic/lobby/{roomCode}/chat")
    public ChatMessage sendMessage(@DestinationVariable String roomCode, ChatMessage message) {
        return message;
    }
}
