import { Queue } from 'bullmq';
import { Injectable } from '@nestjs/common';
import  IORedis from 'ioredis';
import { MailJobData } from './entities/mailer.entity';

@Injectable()
export class MailQueue {
  public queue: Queue;

  constructor() {
    this.queue = new Queue('mail-queue', {
  connection: new IORedis({
    host: '127.0.0.1',
    port: 6379,
    maxRetriesPerRequest: null,   // ✅ fix
  }),
});
  }

  async addBulkMails(mails: MailJobData[]) {
   try {
     await this.queue.addBulk(
      mails.map((mail, idx) => ({
        name: `mail-${idx}`,
        data: mail,
      }))
    );
   } catch (error) {
    throw error
   }
  }
}
