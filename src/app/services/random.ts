import { Service } from '@angular/core';

@Service()
export class Random {
  public getRandom(max: number): number {
    return Math.floor(Math.random() * max) + 1;
  }
}
