import {
  Controller,
  Post,
  Body
} from '@nestjs/common';
import { MailQueue } from './mail.queue';
import { MailJobData } from './entities/mailer.entity';

@Controller('mailer')
export class MailerController {
  constructor(private readonly mailQueue: MailQueue) {}

  @Post('bulk')
  async sendBulk(@Body() mails: MailJobData[]) {
    console.log(mails,"nsjdn")
    try {
      if (mails.length > 100) {
        return { error: 'Limit is 100 mails per request' };
      }
      await this.mailQueue.addBulkMails(mails);
      return { message: 'Mails queued successfully' };
    } catch (error) {return error}
  }

}
