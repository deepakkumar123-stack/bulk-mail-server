import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',  // or your SMTP provider
      port: 587,
      secure: false,
      auth: {
        user: "deepak.kumar@digipineinfotech.com",
        pass: "slkm fhnj bmvh fnzf",
      },
    });
  }

  async sendMail(to: string, subject: string, text: string, html?: string) {
    await this.transporter.sendMail({
      from: `"No Reply" <${process.env.MAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
  }
}
