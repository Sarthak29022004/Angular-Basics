import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-attribute-directive',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './attribute-directive.component.html',
  styleUrl: './attribute-directive.component.css'
})
export class AttributeDirectiveComponent {
 div1BgColor: string = 'red';
 addRedColor(){
  this.div1BgColor = "red";
 }
 addBlueColor(){
  this.div1BgColor = "blue";
 }


 isDiv2Active: boolean = false;
 toggleDiv2Class(){
  this.isDiv2Active = !this.isDiv2Active;
 }

 num1: string = '';
 num2: string = '';

 check:boolean = false;

 studentList: any[] = [
  {studentId:11, totalMarks: 22, name:'Tony', gender:'Male', country:'America', isActive:false},
  {studentId:12, totalMarks: 40, name:'Katrina', gender:'Female', country:'Afganistan', isActive:true},
  {studentId:13, totalMarks: 88, name:'Shahrukh', gender:'Male', country:'India', isActive:true},
  {studentId:14, totalMarks: 93, name:'Jack', gender:'Male', country:'Japan', isActive:false},
  {studentId:15, totalMarks: 70, name:'Deepika', gender:'Female', country:'India', isActive:false},
  {studentId:16, totalMarks: 35, name:'Bruce', gender:'Male', country:'Uk', isActive:true}
 ]

 customStyle: any = {
  'height': '200px',
  'width': '200px',
  'color': 'whitesmoke',
  'background-color': 'green',
  'border': '2px solid black',
  'border-radius': '50%',
  'padding-left': '70px',
  'padding-top': '80px'
 }
}