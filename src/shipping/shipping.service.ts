import { BadRequestException, Injectable } from '@nestjs/common';

export type ShippingZone = 'bangkok' | 'central' | 'north' | 'northeast' | 'east' | 'south';

@Injectable()
export class ShippingService {
  calculateShipping(weight: number, rawZone: string) {
    const zone = rawZone.trim().toLowerCase() as ShippingZone;

    // ปรับอัตราค่าเริ่มต้นและค่าต่อหน่วยตามกติกาในใบงาน
    const zoneRates: Record<ShippingZone, { base: number; perKg: number }> = {
      bangkok: { base: 30, perKg: 10 },
      central: { base: 40, perKg: 12 },
      north: { base: 50, perKg: 15 },
      northeast: { base: 50, perKg: 15 },
      east: { base: 45, perKg: 12 },
      south: { base: 55, perKg: 18 },
    };

    const rate = zoneRates[zone];
    if (!rate) {
      throw new BadRequestException(
        `zone ไม่ถูกต้อง (รองรับ: ${Object.keys(zoneRates).join(', ')})`,
      );
    }

    const totalCost = rate.base + weight * rate.perKg;

    return {
      weight,
      zone,
      baseFee: rate.base,
      perKgFee: rate.perKg,
      totalCost,
    };
  }
}