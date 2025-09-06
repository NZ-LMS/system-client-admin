import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {NgClass, NgForOf, NgStyle} from '@angular/common';

interface StatCard {
  bgColor: string;
  title: string;
  icon:any;
  value: string | number;
}

@Component({
  selector: 'app-admin-cards',
  imports: [
    NgForOf,
    NgStyle,
    NgClass
  ],
  templateUrl: './admin-cards.component.html',
  styleUrl: './admin-cards.component.scss',
  standalone:true
})
export class AdminCardsComponent implements OnChanges{

  @Input() statCardData:any

  statCards: StatCard[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['statCardData'] && changes['statCardData'].currentValue) {
      // console.log('stat card data is (onchnage)', this.statCardData);

      this.statCards = [
        { bgColor: '#0C65D0', icon:'fa fa-book' , title: 'All COURSES', value: this.statCardData?.batchCount ?? 0 },
        { bgColor: '#EF4444', icon:'fa fa-users', title: 'All TRAINERS', value: this.statCardData?.instructorCount ?? 0 },
        { bgColor: '#18B92B', icon:'fa fa-graduation-cap', title: 'All STUDENTS', value: this.statCardData?.studentCount ?? 0 },
        { bgColor: '#636e72', icon:'fa fa-line-chart', title: 'TOTAL REVENUE (LKR)', value: this.formatPrice(this.statCardData?.totalRevenue) },
      ];
    }
  }

  formatPrice(value: number, currency: string = ''): string {

    if (isNaN(value)) return '';

    let formatted: string;

    if (value >= 1_000_000_000) {
      formatted = (value / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
    } else if (value >= 1_000_000) {
      formatted = (value / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    } else if (value >= 1_000) {
      formatted = (value / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    } else {
      formatted = value.toFixed(2).replace(/\.00$/, '');
    }

    return currency + formatted;
  }


}
