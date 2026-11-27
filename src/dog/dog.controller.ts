import { Controller, Get,Param,Query,Req,Post, Body } from '@nestjs/common';
import { DogService } from './dog.service';
import {Query as QueryType} from 'express-serve-static-core';

@Controller('dog')
export class DogController {
    constructor(private readonly dogService: DogService) {}
    
      @Get()
      public getHello(): string {
        return this.dogService.getHello();
      }
    
      @Get('greet/:id')
      public introduce(@Param() params: any, @Query() query: any): string {
        console.log('params:', params);
        console.log('query:', query);
        return this.dogService.introduce();
      }
       @Post('edit')
      public modifyDetail(@Body() body: any, @Query() query: any): string {
        console.log('body:', body);
        return this.dogService.modifyDetail();
      }
    }
    

