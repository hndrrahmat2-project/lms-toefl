<?php
// AuthService.php

class AuthService {
    private $repository;

    public function __construct(AuthRepository $repository) {
        $this->repository = $repository;
    }

    public function register($data) {
        if ($this->repository->emailExists($data['email'])) {
            throw new Exception("Email already registered.");
        }

        if ($this->repository->whatsappExists($data['whatsapp'])) {
            throw new Exception("WhatsApp already registered.");
        }

        $data['password_hash'] = password_hash($data['password'], PASSWORD_DEFAULT);
        
        $userId = $this->repository->createUser($data);

        // Verification Token
        $token = bin2hex(random_bytes(32));
        $tokenHash = password_hash($token, PASSWORD_DEFAULT);
        $expiresAt = date('Y-m-d H:i:s', strtotime('+24 hours'));
        
        $this->repository->createVerificationToken($userId, $tokenHash, $expiresAt);

        // TODO: Trigger Email Send

        return $userId;
    }

    public function verify($token) {
        // Find token
        $tokens = $this->repository->getVerificationTokens();
        $foundToken = null;
        
        foreach ($tokens as $t) {
            if (password_verify($token, $t['token_hash'])) {
                $foundToken = $t;
                break;
            }
        }
        
        if (!$foundToken) {
            throw new Exception("Invalid verification token.");
        }

        // Check expiry
        if (strtotime($foundToken['expires_at']) < time()) {
            // How to delete now? I need to use the token hash, but I have the found token which has the hash.
            // Oh wait, getVerificationTokens() returned token_hash.
            // This is slightly tricky, I need a way to delete by token_hash.
            $this->repository->deleteVerificationToken($foundToken['token_hash']);
            throw new Exception("Verification token expired.");
        }

        // Activate user
        $this->repository->activateUser($foundToken['user_id']);
        $this->repository->deleteVerificationToken($foundToken['token_hash']);

        return true;
    }

    public function login($email, $password, $ip, $userAgent) {
        $user = $this->repository->findUserByEmail($email);
        
        if (!$user || !password_verify($password, $user['password_hash'])) {
            $this->repository->logAttempt($user ? $user['id'] : null, $ip, 'FAILURE');
            throw new Exception("Invalid email or password.");
        }

        if ($user['status'] !== 'ACTIVE') {
            throw new Exception("Account is not active.");
        }

        $sessionToken = bin2hex(random_bytes(32));
        $expiresAt = date('Y-m-d H:i:s', strtotime('+24 hours'));
        
        $this->repository->createSession($user['id'], $sessionToken, $expiresAt, $ip, $userAgent);
        $this->repository->logAttempt($user['id'], $ip, 'SUCCESS');

        return ['token' => $sessionToken, 'user' => ['id' => $user['id'], 'email' => $user['email']]];
    }

    public function logout($token) {
        $this->repository->deleteSession($token);
    }

    public function forgotPassword($email) {
        $user = $this->repository->findUserByEmail($email);
        if (!$user) {
            throw new Exception("User not found.");
        }

        $token = bin2hex(random_bytes(32));
        $tokenHash = password_hash($token, PASSWORD_DEFAULT);
        $expiresAt = date('Y-m-d H:i:s', strtotime('+1 hour'));

        $this->repository->createPasswordResetToken($user['id'], $tokenHash, $expiresAt);
        // TODO: Send email
        return $token;
    }

    public function resetPassword($token, $newPassword) {
        $tokens = $this->repository->findAllResetTokens();
        $foundToken = null;
        
        foreach ($tokens as $t) {
            if (password_verify($token, $t['token_hash'])) {
                $foundToken = $t;
                break;
            }
        }
        
        if (!$foundToken || strtotime($foundToken['expires_at']) < time()) {
            if ($foundToken) $this->repository->deleteResetToken($foundToken['token_hash']);
            throw new Exception("Invalid or expired reset token.");
        }

        $passwordHash = password_hash($newPassword, PASSWORD_DEFAULT);
        $this->repository->updatePassword($foundToken['user_id'], $passwordHash);
        $this->repository->deleteResetToken($foundToken['token_hash']);
        
        // Invalidate sessions
        $this->repository->deleteUserSessions($foundToken['user_id']);
        
        return true;
    }
}
