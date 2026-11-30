import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  getShipping(@Query('weight') weight?: string, @Query('zone') zone?: string) {
    if (!weight || weight.trim() === '' || !zone || zone.trim() === '') {
      throw new BadRequestException('กรุณาระบุ weight และ zone ให้ครบถ้วน');
    }

    const parsedWeight = Number(weight);
    if (Number.isNaN(parsedWeight) || parsedWeight <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขที่มากกว่า 0');
    }

    return this.shippingService.calculateShipping(parsedWeight, zone);
  }
}