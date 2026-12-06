package com.kurbanov.dnd_backend.service;

import com.kurbanov.dnd_backend.dto.DiceRollRequest;
import com.kurbanov.dnd_backend.dto.DiceRollResult;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class DiceService {
    public DiceRollResult countRoll(DiceRollRequest request) {
        DiceRollResult result = new DiceRollResult();
        List<Integer> rolls = new ArrayList<>();
        result.setSenderName(request.getSenderName());
        int sum = 0;
        if (request.getSides() > 100 || request.getSides() < 2) {
            throw new RuntimeException("Введено неправильное количество граней кубика");
        }
        else if (request.getCount() > 100 || request.getCount() <= 0) {
            throw new RuntimeException("Введено неправильное количество кубиков");
        } else {
            for (int i = 0; i < request.getCount(); i++) {
                int currentRoll = ThreadLocalRandom.current().nextInt(1, request.getSides() + 1);
                rolls.add(currentRoll);
                sum = sum + currentRoll;
            }
            sum = sum + request.getModifier();
            result.setTotal(sum);
            result.setRolls(rolls);
            String opForModifier = "+";
            if (request.getModifier() < 0) {
                opForModifier = "";
            }
            result.setFormula(request.getCount() + "d" + request.getSides() + opForModifier + request.getModifier());
            return result;
        }
    }
}

