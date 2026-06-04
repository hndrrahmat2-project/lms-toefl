<?php
// AuthValidator.php

class AuthValidator {
    public static function validateRegistration($data) {
        $errors = [];

        if (empty($data['full_name'])) {
            $errors[] = "Full name is required.";
        }

        if (empty($data['email']) || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            $errors[] = "Valid email is required.";
        }

        if (empty($data['whatsapp'])) {
            $errors[] = "WhatsApp number is required.";
        }

        if (empty($data['password']) || strlen($data['password']) < 8 || 
            !preg_match('/[A-Z]/', $data['password']) || 
            !preg_match('/[a-z]/', $data['password']) || 
            !preg_match('/[0-9]/', $data['password'])) {
            $errors[] = "Password must be at least 8 characters long and contain uppercase, lowercase, and numbers.";
        }

        return $errors;
    }

    public static function validateLogin($data) {
        $errors = [];
        if (empty($data['email'])) $errors[] = "Email is required.";
        if (empty($data['password'])) $errors[] = "Password is required.";
        return $errors;
    }

    public static function validateForgotPassword($data) {
        $errors = [];
        if (empty($data['email']) || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            $errors[] = "Valid email is required.";
        }
        return $errors;
    }

    public static function validateResetPassword($data) {
        $errors = [];
        if (empty($data['password']) || strlen($data['password']) < 8) {
            $errors[] = "Password must be at least 8 characters long.";
        }
        return $errors;
    }
}
