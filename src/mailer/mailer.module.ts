import { Module } from '@nestjs/common';
import { MailerService } from './mailer.service';
import { MailerController } from './mailer.controller';
import { MailQueue } from './mail.queue';
import { MailProcessor } from './mail.processor';

@Module({
  controllers: [MailerController],
  providers: [MailerService,MailQueue,MailProcessor],
})
export class MailerModule {}
