package com.kurbanov.dnd_backend.dto;

import java.util.List;

public class DiceRollResult {
    private String senderName;
    private String formula; //2d6+2
    private List<Integer> rolls;
    private int total;

    public DiceRollResult() {}

    public String getSenderName() {
        return senderName;
    }

    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getFormula() {
        return formula;
    }

    public void setFormula(String formula) {
        this.formula = formula;
    }

    public List<Integer> getRolls() {
        return rolls;
    }

    public void setRolls(List<Integer> rolls) {
        this.rolls = rolls;
    }

    public int getTotal() {
        return total;
    }

    public void setTotal(int total) {
        this.total = total;
    }
}
