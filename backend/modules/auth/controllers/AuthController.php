<?php
// AuthController.php

require_once __DIR__ . '/../validators/AuthValidator.php';
require_once __DIR__ . '/../repositories/AuthRepository.php';
require_once __DIR__ . '/../services/AuthService.php';

class AuthController {
    private $service;

    public function __construct(AuthService $service) {
        $this->service = $service;
    }

    public function register($requestData) {
        $errors = AuthValidator::validateRegistration($requestData);
        if (!empty($errors)) {
            return ['status' => 'error', 'errors' => $errors];
        }

        try {
            $this->service->register($requestData);
            return ['status' => 'success', 'message' => 'Account created successfully.'];
        } catch (Exception $e) {
            return ['status' => 'error', 'message' => $e->getMessage()];
        }
    }

    public function verifyEmail($token) {
        try {
            $this->service->verify($token);
            return ['status' => 'success', 'message' => 'Email verified successfully.'];
        } catch (Exception $e) {
            return ['status' => 'error', 'message' => $e->getMessage()];
        }
    }

    public function login($requestData) {
        $errors = AuthValidator::validateLogin($requestData);
        if (!empty($errors)) return ['status' => 'error', 'errors' => $errors];

        try {
            $result = $this->service->login($requestData['email'], $requestData['password'], $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1', $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown');
            return ['status' => 'success', 'data' => $result];
        } catch (Exception $e) {
            return ['status' => 'error', 'message' => $e->getMessage()];
        }
    }

    public function logout($token) {
        $this->service->logout($token);
        return ['status' => 'success', 'message' => 'Logged out successfully.'];
    }

    public function forgotPassword($requestData) {
        $errors = AuthValidator::validateForgotPassword($requestData);
        if (!empty($errors)) return ['status' => 'error', 'errors' => $errors];

        try {
            $token = $this->service->forgotPassword($requestData['email']);
            return ['status' => 'success', 'message' => 'Instructions sent to email.', 'token' => $token];
        } catch (Exception $e) {
            return ['status' => 'error', 'message' => $e->getMessage()];
        }
    }

    public function resetPassword($requestData) {
        $errors = AuthValidator::validateResetPassword($requestData);
        if (!empty($errors)) return ['status' => 'error', 'errors' => $errors];

        try {
            $this->service->resetPassword($requestData['token'], $requestData['password'], $requestData['tokenHash']);
            return ['status' => 'success', 'message' => 'Password reset successfully.'];
        } catch (Exception $e) {
            return ['status' => 'error', 'message' => $e->getMessage()];
        }
    }
}
