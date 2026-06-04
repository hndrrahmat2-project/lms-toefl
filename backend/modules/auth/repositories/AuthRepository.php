<?php
// AuthRepository.php

class AuthRepository {
    private $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    public function emailExists($email) {
        $stmt = $this->db->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        return $stmt->fetch() !== false;
    }

    public function whatsappExists($whatsapp) {
        $stmt = $this->db->prepare("SELECT id FROM users WHERE whatsapp = ?");
        $stmt->execute([$whatsapp]);
        return $stmt->fetch() !== false;
    }

    public function createUser($data) {
        $stmt = $this->db->prepare("INSERT INTO users (email, whatsapp, password_hash, full_name, status) VALUES (?, ?, ?, ?, 'PENDING_VERIFICATION')");
        $stmt->execute([
            $data['email'],
            $data['whatsapp'],
            $data['password_hash'],
            $data['full_name']
        ]);
        return $this->db->lastInsertId();
    }

    public function createVerificationToken($userId, $tokenHash, $expiresAt) {
        $stmt = $this->db->prepare("INSERT INTO verification_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)");
        $stmt->execute([$userId, $tokenHash, $expiresAt]);
    }

    public function getVerificationTokens() {
        $stmt = $this->db->prepare("SELECT user_id, token_hash, expires_at FROM verification_tokens");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function activateUser($userId) {
        $stmt = $this->db->prepare("UPDATE users SET status = 'ACTIVE', is_verified = 1 WHERE id = ?");
        $stmt->execute([$userId]);
    }

    public function deleteVerificationToken($tokenHash) {
        $stmt = $this->db->prepare("DELETE FROM verification_tokens WHERE token_hash = ?");
        $stmt->execute([$tokenHash]);
    }

    public function findUserByEmail($email) {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function createSession($userId, $token, $expiresAt, $ip, $userAgent) {
        $stmt = $this->db->prepare("INSERT INTO user_sessions (user_id, session_token, expires_at, ip_address, user_agent) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$userId, $token, $expiresAt, $ip, $userAgent]);
    }

    public function deleteSession($token) {
        $stmt = $this->db->prepare("DELETE FROM user_sessions WHERE session_token = ?");
        $stmt->execute([$token]);
    }

    public function logAttempt($userId, $ip, $status) {
        $stmt = $this->db->prepare("INSERT INTO login_logs (user_id, ip_address, status) VALUES (?, ?, ?)");
        $stmt->execute([$userId, $ip, $status]);
    }

    public function logAuditEvent($userId, $action, $details) {
        $stmt = $this->db->prepare("INSERT INTO audit_logs (user_id, action, details, created_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)");
        $stmt->execute([$userId, $action, $details]);
    }

    public function createPasswordResetToken($userId, $tokenHash, $expiresAt) {
        $stmt = $this->db->prepare("INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, ?)");
        $stmt->execute([$userId, $tokenHash, $expiresAt]);
    }

    public function findAllResetTokens() {
        $stmt = $this->db->prepare("SELECT user_id, token_hash, expires_at FROM password_resets");
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function deleteUserSessions($userId) {
        $stmt = $this->db->prepare("DELETE FROM user_sessions WHERE user_id = ?");
        $stmt->execute([$userId]);
    }

    public function updatePassword($userId, $passwordHash) {
        $stmt = $this->db->prepare("UPDATE users SET password_hash = ? WHERE id = ?");
        $stmt->execute([$passwordHash, $userId]);
    }

    public function deleteResetToken($tokenHash) {
        $stmt = $this->db->prepare("DELETE FROM password_resets WHERE token_hash = ?");
        $stmt->execute([$tokenHash]);
    }
}
