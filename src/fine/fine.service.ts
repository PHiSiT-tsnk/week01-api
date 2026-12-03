import { BadRequestException, Injectable } from '@nestjs/common';

export type FineType = 'general' | 'reserve' | 'reference';

@Injectable()
export class FineService {
  calculateFine(days: number, rawType: string) {
    const type = rawType.trim().toLowerCase() as FineType;

    const allowedTypes: FineType[] = ['general', 'reserve', 'reference'];
    if (!allowedTypes.includes(type)) {
      throw new BadRequestException(
        `type ไม่ถูกต้อง (รองรับ: ${allowedTypes.join(', ')})`,
      );
    }

    let fine = 0;

    if (type === 'general') {
      fine = days <= 2 ? 0 : (days - 2) * (25 / 6);
    } else if (type === 'reserve') {
      fine = days * 14;
    } else if (type === 'reference') {
      fine = Math.min(days * 10, 500);
    }

    const totalFine = Math.min(Math.round(fine), 500);

    return {
      days,
      type,
      fine: totalFine,
    };
  }
}