import { Component, inject, input, signal } from '@angular/core';
import { Random as RandomService } from '../services/random';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random {
  private randomService = inject(RandomService);

  max = input<number>(100);

  randomNumber = signal<number | null>(null);

  public generateRandom(): void {
    this.randomNumber.set(
      this.randomService.getRandom(this.max())
    );
  }

  public isLowerHalf(): boolean {
    const number = this.randomNumber();

    return number !== null && number <= 0.5 * this.max();
  }
}
