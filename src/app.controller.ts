import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  @MessagePattern({ cmd: 'sum' })
  sum(@Payload() data: number[]): number {
    console.log('Adding numbers:', data);
    return (data || []).reduce((a, b) => a + b);
  }

  @EventPattern('user_created')
  handleUserCreated(@Payload()data: Record<string,unknown>) {
    console.log('Handling user_created event:', data);
  }
}
