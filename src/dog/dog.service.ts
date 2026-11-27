import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    public getHello(): string {
    return 'WOOF-WOOF!';
  }

    public introduce(): string {
    return 'I am a REX!';
  }
}
