import { BadRequestException, Injectable } from '@nestjs/common';

export type FineType = 'general' | 'book' | 'traffic' | 'late';

@Injectable()
export class FineService {
  calculateFine(days: number, rawType: string) {
    const type = rawType.trim().toLowerCase() as FineType;

    // ปรับอัตราค่าปรับต่อวันตามใบงาน
    const ratePerDayMap: Record<FineType, number> = {
      general: 20,
      book: 10,
      traffic: 100,
      late: 50,
    };

    const ratePerDay = ratePerDayMap[type];
    if (ratePerDay === undefined) {
      throw new BadRequestException(
        `type ไม่ถูกต้อง (รองรับ: ${Object.keys(ratePerDayMap).join(', ')})`,
      );
    }

    const totalFine = days * ratePerDay;

    return {
      days,
      type,
      ratePerDay,
      totalFine,
    };
  }
}