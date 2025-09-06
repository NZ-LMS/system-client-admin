import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {Rating} from 'primeng/rating';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-view-success-story',
  imports: [
    // NgForOf,
    NgIf,
    Rating,
    FormsModule
  ],
  templateUrl: './view-success-story.component.html',
  styleUrl: './view-success-story.component.scss',
  standalone:true
})
export class ViewSuccessStoryComponent implements OnInit ,  OnChanges{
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
