package com.gsu.backend.users.service.impl;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@RequiredArgsConstructor
@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendVerificationEmail(String to, String subject, String verificationCode) throws MessagingException {
        String htmlMessage = createVerificationEmail(verificationCode);

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(htmlMessage, true);
        mailSender.send(message);
    }

    public void sendPasswordResetEmail(String to, String subject, String resetLink) throws MessagingException {
        String htmlMessage = createPasswordResetEmail(resetLink);

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(htmlMessage, true);
        mailSender.send(message);
    }

    public String createVerificationEmail(String verificationCode) {
        return "<!DOCTYPE html>"
                + "<html>"
                + "<head>"
                + "    <meta charset=\"UTF-8\">"
                + "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">"
                + "    <title>Your Verification Code</title>"
                + "</head>"
                + "<body>"
                + "    <div>"
                + "        <div>"
                + "            <h1>Verify Your Account</h1>"
                + "        </div>"
                + "        <div>"
                + "            <p style=\"font-size: 18px;\">"
                + "                Thank you for registering! Please use the following verification code to complete your signup:"
                + "            </p>"
                + "            <div>"
                + "                <div>"
                + "                    <span style=\"font-size: 36px; font-weight: bold; letter-spacing: 3px;\">" + verificationCode + "</span>"
                + "                </div>"
                + "            </div>"
                + "            <p style=\"font-size: 16px;\">"
                + "                This code will expire in 15 minutes. If you didn't request this, please ignore this email."
                + "            </p>"
                + "        </div>"
                + "        <div>"
                + "            <p style=\"font-size: 14px;\">© " + LocalDate.now().getYear() + " GSU Chat. All rights reserved.</p>"
                + "        </div>"
                + "    </div>"
                + "</body>"
                + "</html>";
    }

    public String createPasswordResetEmail(String resetLink) {
        return "<!DOCTYPE html>"
                + "<html>"
                + "<head>"
                + "    <meta charset=\"UTF-8\">"
                + "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">"
                + "    <title>Password Reset Request</title>"
                + "</head>"
                + "<body>"
                + "    <div>"
                + "        <div>"
                + "            <h1>Reset Your Password</h1>"
                + "        </div>"
                + "        <div>"
                + "            <p style=\"font-size: 18px;\">"
                + "                We received a request to reset your password. Click the link below to proceed:"
                + "            </p>"
                + "            <div>"
                + "                <a href=\"" + resetLink + "\" style=\"font-size: 20px; font-weight: bold; text-decoration: underline;\">"
                + "                    Reset Password"
                + "                </a>"
                + "            </div>"
                + "            <p style=\"font-size: 16px;\">"
                + "                If you did not request this, you can safely ignore this email."
                + "            </p>"
                + "        </div>"
                + "        <div>"
                + "            <p style=\"font-size: 14px;\">© " + LocalDate.now().getYear() + " GSU Chat. All rights reserved.</p>"
                + "        </div>"
                + "    </div>"
                + "</body>"
                + "</html>";
    }


}
