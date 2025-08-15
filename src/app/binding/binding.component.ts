import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-binding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './binding.component.html',
  styleUrl: './binding.component.css'
})
export class BindingComponent {
  title: string = 'firstAngularApp';
  imgUrl: string ='https://d585tldpucybw.cloudfront.net/sfimages/default-source/blogs/2023/2023-11/angular-logo-1200-303.png?sfvrsn=d8bbe35c_3'
  isDisable: boolean = true;
  isActive: boolean = true;
  fruitName: string = 'Apple';
  userName: string = "John Doe" ;
  textValue: string = "this value is coming from component";

  buttonClick(){
    console.log('Binding Event');
  }
  buttonClick1(){
    console.log('Binding Event1');
  }
  keyEnter(){
    console.log('key Pressed');
  }
  KeyCode(event:any){
    console.log(event.keyCode);
    if(event.keyCode == 32){
      console.log("Enter key pressed");
    }
  }
  keyTemp(user:HTMLInputElement){
    console.log(user.value);
  }

  updateUserName(username:HTMLInputElement){  //Two Way Data Binding
    this.userName = username.value;
    console.log(this.userName);
  }
  
  twowaybinding(){
    console.log(this.textValue);
  }

  constructor(private router: Router){

  }
  goToAttribute(){
    this.router.navigateByUrl('attribute-directive');
  }
}
