import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(@Query('days') days?: string, @Query('type') type?: string) {
    if (!days || days.trim() === '' || !type || type.trim() === '') {
      throw new BadRequestException('กรุณาระบุ days และ type ให้ครบถ้วน');
    }

    const parsedDays = Number(days);
    if (Number.isNaN(parsedDays) || parsedDays < 0) {
      throw new BadRequestException('days ต้องเป็นตัวเลขที่ไม่ติดลบ');
    }

    return this.fineService.calculateFine(parsedDays, type);
  }
}