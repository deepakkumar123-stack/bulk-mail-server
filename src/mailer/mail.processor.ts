import { Worker } from 'bullmq';
import { Injectable } from '@nestjs/common';
import  IORedis from 'ioredis';
import { MailerService } from './mailer.service';
import { MailJobData } from './entities/mailer.entity';

@Injectable()
export class MailProcessor {
  private worker: Worker;

  constructor(private readonly mailerService: MailerService) {
    this.worker = new Worker(
      'mail-queue',
      async (job) => {
        
        const data = job.data as MailJobData;
        if(!data.subject&&!data.to) throw new Error("subject and to  is required")
        await this.mailerService.sendMail(data.to, data.subject, data.text, data.html);
      },
       {
    connection: new IORedis({
      host: '127.0.0.1',
      port: 6379,
      maxRetriesPerRequest: null,   // ✅ fix
    }),
  },
    );

    this.worker.on('completed', (job) => {
      console.log(`Mail sent: ${job.id}`);
    });

    this.worker.on('failed', (job, err) => {
      console.error(`Mail failed: ${job?.id}`, err);
    });
  }
}
