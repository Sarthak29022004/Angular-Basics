import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Component({
  selector: 'app-directive',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './directive.component.html',
  styleUrl: './directive.component.css'
})
export class DirectiveComponent {
  isLoggedIn: boolean = false;
  userName: string = 'Tony Stark';
  count: number = 0;
  userRole: string = 'Admin';
  users: string[] = ['John', 'Sam', 'Smith', 'Raj'];
  usersObj: Array<any> = [      //Object array (important)
    {id: 1, name: 'John', email: 'John@gmail.com'},
    {id: 2, name: 'Sam', email: 'Sam@gmail.com'},
    {id: 3, name: 'Smith', email: 'Smith@gmail.com'},
    {id: 4, name: 'Raj', email: 'Raj@gmail.com'}
  ]
  isLoggedin: boolean = true;

  constructor(){
    console.log(this.usersObj.length);
  }

  isAdmin:boolean = true;
  isMember:boolean = false;
  isGuest:boolean = false;

  countClick(){
    this.count ++
    console.log(this.count);
  }

  addNewUser(){
    let user = {id: 5, name: 'User1', email:'user@gmail.com'}
    this.usersObj.push(user); 
  }

  onDelete(index:number){
    this.usersObj.splice(index, 1);
  }
}