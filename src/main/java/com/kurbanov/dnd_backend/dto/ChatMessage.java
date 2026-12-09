package com.kurbanov.dnd_backend.dto;

public class ChatMessage {
    private String sender;
    private String text;

    public ChatMessage() {}

    public String getSender() {
        return sender;
    }

    public void setSender(String sender) {
        this.sender = sender;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
}
