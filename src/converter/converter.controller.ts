import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ConverterService } from './converter.service.js';

@Controller('converter')
export class ConverterController {
  constructor(private readonly converterService: ConverterService) {}

  @Get()
  convert(@Query('value') value?: string) {
    if (value === undefined || value.trim() === '') {
      throw new BadRequestException('กรุณาระบุ query parameter value');
    }

    const num = Number(value);
    if (Number.isNaN(num)) {
      throw new BadRequestException('value ต้องเป็นตัวเลข');
    }

    return {
      input: num,
      result: this.converterService.convert(num),
    };
  }
}