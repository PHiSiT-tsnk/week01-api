import { BadRequestException, Injectable } from '@nestjs/common';

export type ElectricityType = 'residential' | 'business';

@Injectable()
export class ElectricityService {
  calculateElectricity(units: number, rawType: string) {
    const type = rawType.trim().toLowerCase() as ElectricityType;

    const allowedTypes: ElectricityType[] = ['residential', 'business'];
    if (!allowedTypes.includes(type)) {
      throw new BadRequestException(
        `type ไม่ถูกต้อง (รองรับ: ${allowedTypes.join(', ')})`,
      );
    }

    const serviceCharge = 40;
    let energyCharge = 0;

    if (type === 'residential') {
      const tier1 = Math.min(units, 100) * 3;
      const tier2 = Math.max(units - 100, 0) * 3.5;
      energyCharge = tier1 + tier2;
    } else if (type === 'business') {
      energyCharge = units * 3.8;
    }

    const total = Number((serviceCharge + energyCharge).toFixed(2));

    return {
      units,
      type,
      serviceCharge,
      energyCharge: Number(energyCharge.toFixed(2)),
      total,
    };
  }
}