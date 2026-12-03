package com.kurbanov.dnd_backend.controller;

import com.kurbanov.dnd_backend.dto.DiceRollRequest;
import com.kurbanov.dnd_backend.dto.DiceRollResult;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import com.kurbanov.dnd_backend.service.DiceService;

@Controller
public class DiceController {
    private final DiceService diceService;

    public DiceController(DiceService diceService) {this.diceService = diceService;}

    @MessageMapping("/lobby/{roomCode}/roll")
    @SendTo("/topic/lobby/{roomCode}/result")
    public DiceRollResult sendRollResult(@DestinationVariable String roomCode, DiceRollRequest roll) {
        return diceService.countRoll(roll);
    }
}
