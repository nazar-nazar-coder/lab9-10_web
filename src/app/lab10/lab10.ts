import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lab10',
  standalone: true,
  templateUrl: './lab10.html',
  styleUrls: ['./lab10.css'],
  imports: [CommonModule, FormsModule],
})
export class Lab10 {
  // -------------------------------
  // ОДНОВИМІРНИЙ МАСИВ
  // -------------------------------
  arrayInput: string = '';
  array: number[] = [];
  isDescendingResult: boolean | null = null;
  arrayError: string = '';

  checkDescending() {
    this.arrayError = '';
    this.isDescendingResult = null;

    // Розбиваємо рядок по пробілах/комах
    const raw = this.arrayInput.split(/[\s,]+/).filter((x) => x.trim() !== '');

    // Валідація
    for (let value of raw) {
      if (!/^[-]?\d+$/.test(value)) {
        this.arrayError = 'Вводьте тільки цілі числа!';
        return;
      }
    }

    this.array = raw.map((v) => Number(v));

    // Перевірка на спадання
    for (let i = 1; i < this.array.length; i++) {
      if (this.array[i] > this.array[i - 1]) {
        this.isDescendingResult = false;
        return;
      }
    }

    this.isDescendingResult = true;
  }

  // -------------------------------
  // ДВОВИМІРНИЙ МАСИВ
  // -------------------------------
  a1: number | null = null;
  a2: number | null = null;
  a3: number | null = null;

  matrix: number[][] | null = null;

  generateMatrix() {
    if (this.a1 === null || this.a2 === null || this.a3 === null) {
      this.matrix = null;
      return;
    }

    const a = [this.a1, this.a2, this.a3];
    const B: number[][] = [];

    for (let i = 0; i < 3; i++) {
      B[i] = [];
      for (let j = 0; j < 3; j++) {
        B[i][j] = a[i] - 3 * a[j];
      }
    }

    this.matrix = B;
  }
}
