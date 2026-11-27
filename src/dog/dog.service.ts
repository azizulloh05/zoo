import { Injectable } from '@nestjs/common';
// Dog Service
@Injectable()
export class DogService {
    public getHello(): string {
    return 'WOOF-WOOF!';
  }

    public introduce(): string {
    return 'I am a REX!';
  }
  public modifyDetail(): string {
    return 'Successfully modified !';
  }
}
