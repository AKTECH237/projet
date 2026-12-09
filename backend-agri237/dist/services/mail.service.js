import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
const transporter = nodemailer.createTransport({
    host: env.smtpHost,
    port: env.smtpPort,
    secure: env.smtpSecure,
    auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
    },
});
export async function sendResetPasswordEmail(to, resetUrl) {
    await transporter.sendMail({
        from: env.mailFrom,
        to,
        subject: 'Réinitialisation de votre mot de passe',
        html: `
      <p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
      <p>Cliquez sur ce lien (valable 15 minutes) : <a href="${resetUrl}">${resetUrl}</a></p>
      <p>Si vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail.</p>
    `,
    });
}
//# sourceMappingURL=mail.service.js.map