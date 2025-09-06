import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {Rating} from 'primeng/rating';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-view-mail',
  imports: [
    // NgIf
  ],
  templateUrl: './view-mail.component.html',
  styleUrl: './view-mail.component.scss',
  standalone:true
})
export class ViewMailComponent implements OnInit ,  OnChanges{
@Input() selectedStory: any;

  ngOnInit(): void {
    // console.log('view story', this.selectedStory);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedStory'] && changes['selectedStory'].currentValue) {
    // console.log('selected Story is (onchnage)', this.selectedStory);
    // this.setValues();
  }
}
}
