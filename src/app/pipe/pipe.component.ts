import { AsyncPipe, DatePipe, JsonPipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval, Observable, map } from 'rxjs';
import { NaPipe } from '../na.pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pipe',
  standalone: true,
  imports: [NaPipe,UpperCasePipe, LowerCasePipe, TitleCasePipe, DatePipe, JsonPipe, AsyncPipe, RouterLink],
  templateUrl: './pipe.component.html',
  styleUrl: './pipe.component.css'
})
export class PipeComponent {
  firstName: string = "angular";
  fullName: string = "sarthak sanjay bobhate";
  currentDate: Date = new Date();

  student: any = {
    name: "Sarthak",
    city: "Kolhapur",
    empId: 14,
    state: ""
  }

  currentTime: Observable<Date> = new Observable<Date>;
  constructor() {
    this.currentTime = interval(1000).pipe(map(() => new Date()));
  }
}