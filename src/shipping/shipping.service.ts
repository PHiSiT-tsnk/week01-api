import { BadRequestException, Injectable } from '@nestjs/common';

export type ShippingZone = 'bangkok' | 'north' | 'south';

@Injectable()
export class ShippingService {
  calculateShipping(weight: number, rawZone: string) {
    const zone = rawZone.trim().toLowerCase() as ShippingZone;

    const zoneFeeMap: Record<ShippingZone, number> = {
      bangkok: 0,
      north: 10,
      south: 25,
    };

    const zoneFee = zoneFeeMap[zone];
    if (zoneFee === undefined) {
      throw new BadRequestException(
        `zone ไม่ถูกต้อง (รองรับ: ${Object.keys(zoneFeeMap).join(', ')})`,
      );
    }

    const extraWeight = weight > 1 ? Math.ceil(weight - 1) : 0;
    const baseFee = 50 + extraWeight * 18;
    const total = baseFee + zoneFee;

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}