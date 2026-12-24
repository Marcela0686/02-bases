import { Component, WritableSignal, effect, signal } from '@angular/core';

@Component({
  template: `
    <div class="counter-page">
      <h1>Counter Page</h1>
      <h3>Current value: {{ counter }}</h3>
      <button (click)="increaseBy(1)">Increase</button>
      <button (click)="increaseBy(-1)">Decrease</button>
      <button (click)="resetCounter()">Reset</button>
    </div>
  `
})
export class CounterPageComponent {
  counter = 10;
  counterSignal: WritableSignal<number> = signal(this.counter);

  constructor() {
    effect(() => {
      this.counter = this.counterSignal();
    });
  }

  increaseBy(value: number): void {
    this.counterSignal.set(this.counterSignal() + value);
  }

  resetCounter(): void {
    this.counterSignal.set(10);
  }
}

