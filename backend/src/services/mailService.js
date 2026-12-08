import path from 'path'
import nodemailer from 'nodemailer'

const logoPath = path.resolve(import.meta.dirname, '../assets/jwl_logo.png')

function createTransporter() {
    if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
        return null
    }

    return nodemailer.createTransport({
        host: process.env.MAIL_HOST || 'sandbox.smtp.mailtrap.io',
        port: Number(process.env.MAIL_PORT) || 2525,
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS,
        },
    })
}

export async function sendWelcomeEmail({ name, email }) {
    const transporter = createTransporter()

    if (!transporter) {
        console.warn('Mailtrap não configurado no .env — e-mail de boas-vindas ignorado.')
        return
    }

    const appUrl = process.env.FRONTEND_URL || 'http://localhost:5173'

    await transporter.sendMail({
        from: process.env.MAIL_FROM || 'JWL Player <no-reply@jwl.local>',
        to: email,
        subject: 'Bem-vindo(a) ao JWL Player!',
        text: `Olá, ${name}! Sua conta no JWL Player foi criada com sucesso. Acesse sua biblioteca em ${appUrl}`,
        attachments: [
            {
                filename: 'jwl_logo.png',
                path: logoPath,
                cid: 'jwl-logo',
            },
        ],
        html: `
            <div style="margin: 0; padding: 32px 16px; background-color: #030303; font-family: Arial, Helvetica, sans-serif; color: #ffffff;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 560px; margin: 0 auto; background-color: #0a0a0a; border: 1px solid #2a2a2a; border-radius: 16px; overflow: hidden;">
                    <tr>
                        <td style="padding: 32px 32px 20px; text-align: center; background: linear-gradient(180deg, #5C0225 0%, #0a0a0a 100%);">
                            <img src="cid:jwl-logo" alt="JWL Player" width="140" style="display: block; margin: 0 auto 16px; height: auto;" />
                            <h1 style="margin: 0; font-size: 24px; font-weight: 700; color: #ffffff;">
                                Bem-vindo(a), ${name}!
                            </h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 24px 32px; font-size: 15px; line-height: 1.6; color: #d4d4d4;">
                            <p style="margin: 0 0 16px;">
                                Sua conta no <strong style="color: #FF0666;">JWL Player</strong> foi criada com sucesso.
                            </p>
                            <p style="margin: 0 0 24px;">
                                Agora você já pode enviar suas faixas MP3, personalizar capas, montar álbuns inteiros e organizar suas próprias playlists.
                            </p>
                            <div style="text-align: center; margin: 28px 0;">
                                <a href="${appUrl}/app" style="display: inline-block; padding: 12px 28px; background-color: #FF0666; color: #ffffff; text-decoration: none; font-weight: 700; border-radius: 999px; font-size: 14px;">
                                    Abrir minha biblioteca
                                </a>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 16px 32px 24px; border-top: 1px solid #1a1a1a; text-align: center; font-size: 12px; color: #676767;">
                            Enviado automaticamente por JWL Player • Sua biblioteca musical pessoal
                        </td>
                    </tr>
                </table>
            </div>
        `,
    })
}
