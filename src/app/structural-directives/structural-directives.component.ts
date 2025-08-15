import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-structural-directives',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './structural-directives.component.html',
  styleUrl: './structural-directives.component.css'
})
export class StructuralDirectivesComponent {
  isDiv1Visible: boolean = true;
  showDiv1() {
    this.isDiv1Visible = true;
  }
  hideDiv1() {
    this.isDiv1Visible = false;
  }

  isDiv2Visible: boolean = true;
  toggle() {
    this.isDiv2Visible = !this.isDiv2Visible;
  }

  num1: string = '';
  num2: string = '';

  isActive: boolean = true;

  isDiv4Visible: string = '';

  //ngFor work
  cityArray: string[] = ['Kolhapur', 'Pune', 'Mumbai', 'Delhi'];

  studentArray: any[]=[
    {id:1, name:'aaa', city:'pune',isActive:false},
    {id:2, name:'bbb', city:'kolhapur',isActive:false},
    {id:3, name:'ccc', city:'thane',isActive:true},
    {id:4, name:'ddd', city:'kagal',isActive:false},
    {id:5, name:'eee', city:'Mumbai',isActive:false},
    {id:6, name:'fff', city:'Delhi',isActive:false},
  ]
  constructor(private router:Router){

  }
  goToAttribute(){
    this.router.navigateByUrl('attribute-directive');
  }
}
