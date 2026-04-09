package com.skill14.auth.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 50)
    private String username;

    @Column(nullable = false, length = 100)
    private String email;

    @Column(nullable = false)
    private String password;

    // ── Constructors ──────────────────────────────────────────────────────────
    public User() {}

    public User(Long id, String username, String email, String password) {
        this.id       = id;
        this.username = username;
        this.email    = email;
        this.password = password;
    }

    // Builder factory
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long   id;
        private String username;
        private String email;
        private String password;

        public Builder id(Long id)             { this.id = id; return this; }
        public Builder username(String u)      { this.username = u; return this; }
        public Builder email(String e)         { this.email = e; return this; }
        public Builder password(String p)      { this.password = p; return this; }
        public User build() {
            return new User(id, username, email, password);
        }
    }

    // ── Getters & Setters ─────────────────────────────────────────────────────
    public Long   getId()       { return id; }
    public void   setId(Long id){ this.id = id; }

    public String getUsername()             { return username; }
    public void   setUsername(String u)     { this.username = u; }

    public String getEmail()                { return email; }
    public void   setEmail(String e)        { this.email = e; }

    public String getPassword()             { return password; }
    public void   setPassword(String p)     { this.password = p; }

    @Override
    public String toString() {
        return "User{id=" + id + ", username='" + username + "', email='" + email + "'}";
    }
}
