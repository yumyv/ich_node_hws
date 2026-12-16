export namespace Finance {
  export class LoanCalculator {
    constructor(
      public amount: number,
      public annualRate: number,
      public months: number
    ) {}

    calculateMonthlyPayment(): number {
      if (!Number.isInteger(this.months) || this.months <= 0) {
        throw new Error('Срок кредита должен быть целым положительным числом месяцев');
      }

      const monthlyRate = this.annualRate / 100 / 12;

      if (monthlyRate === 0) {
        return this.amount / this.months;
      }

      return (this.amount * monthlyRate) / (1 - (1 + monthlyRate) ** -this.months);
    }
  }

  export class TaxCalculator {
    constructor(public income: number, public taxRate: number) {}

    calculateTax(): number {
      return (this.income * this.taxRate) / 100;
    }
  }
}
