import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

class Field {
  constructor(public name: string, public r: number, public k: number) {}

  getYieldPerUnit(): number {
    return this.k * this.r;
  }
}

class PotatoField extends Field {
  constructor(name: string, r: number, k: number, public S: number) {
    super(name, r, k);
  }

  getTotalYield(): number {
    return this.getYieldPerUnit() * this.S;
  }
}

@Component({
  selector: 'app-lab9',
  templateUrl: './lab9.html',
  styleUrls: ['./lab9.css'],
  imports: [CommonModule, FormsModule],
})
export class Lab9 {
  fieldName: string = 'Картопляне поле';
  r: number = 0;
  S: number = 0;
  k: number = 1;
  result: string = '';
  fieldType: string = 'potato';

  calculateYield(): void {
    // Валідація даних
    if (this.r <= 0) {
      this.result = 'Помилка: Вага насіння має бути більше 0';
      return;
    }
    if (this.S <= 0) {
      this.result = 'Помилка: Площа поля має бути більше 0';
      return;
    }
    if (this.k <= 0) {
      this.result = 'Помилка: Коефіцієнт має бути більше 0';
      return;
    }

    // Створення об'єкта поля та розрахунок
    const potatoField = new PotatoField(this.fieldName, this.r, this.k, this.S);

    const yieldPerUnit = potatoField.getYieldPerUnit();
    const totalYield = potatoField.getTotalYield();

    this.result = `
Результати розрахунку:
----------------------
Назва поля: ${potatoField.name}
Вага насіння (r): ${potatoField.r} кг/од.площі
Коефіцієнт (k): ${potatoField.k}
Площа поля (S): ${potatoField.S} га

Урожай з одиниці площі: ${yieldPerUnit.toFixed(2)} кг/га
Загальний урожай з поля: ${totalYield.toFixed(2)} кг
    `.trim();
  }

  clearForm(): void {
    this.r = 0;
    this.S = 0;
    this.k = 1;
    this.result = '';
    this.fieldName = 'Картопляне поле';
  }
}
