import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(@Query('units') units?: string, @Query('type') type?: string) {
    if (!units || units.trim() === '' || !type || type.trim() === '') {
      throw new BadRequestException('กรุณาระบุ units และ type ให้ครบถ้วน');
    }

    const parsedUnits = Number(units);
    if (Number.isNaN(parsedUnits) || parsedUnits < 0) {
      throw new BadRequestException('units ต้องเป็นตัวเลขที่ไม่ติดลบ');
    }

    return this.electricityService.calculateElectricity(parsedUnits, type);
  }
}