import { BadRequestException, Injectable } from '@nestjs/common';

export type ElectricityType = 'residential' | 'commercial' | 'industrial';

@Injectable()
export class ElectricityService {
  calculateElectricity(units: number, rawType: string) {
    const type = rawType.trim().toLowerCase() as ElectricityType;

    // ปรับอัตราต่อหน่วยหรือขั้นบันไดตามตารางในใบงาน
    const ratePerUnitMap: Record<ElectricityType, number> = {
      residential: 4,
      commercial: 6,
      industrial: 5,
    };

    const ratePerUnit = ratePerUnitMap[type];
    if (ratePerUnit === undefined) {
      throw new BadRequestException(
        `type ไม่ถูกต้อง (รองรับ: ${Object.keys(ratePerUnitMap).join(', ')})`,
      );
    }

    const totalBill = units * ratePerUnit;

    return {
      units,
      type,
      ratePerUnit,
      totalBill,
    };
  }
}