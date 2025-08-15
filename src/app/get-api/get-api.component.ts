import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { AlertComponent } from '../Reusable_ Component/alert/alert.component';
import { ButtonComponent } from "../Reusable_ Component/button/button.component";

@Component({
  selector: 'app-get-api',
  standalone: true,
  imports: [AlertComponent, ButtonComponent],
  templateUrl: './get-api.component.html',
  styleUrl: './get-api.component.css'
})
export class GetApiComponent {

  userList: any[] = [];
  customerList: any[] = [];

  // http = inject(HttpClient);
  constructor(private http: HttpClient) {

  }

  getAllUser() {
    //debugger;
    this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((result: any) => {
      //debugger;
      this.userList = result;
    }, (error: any) => { //error is optional but you write error is sign of good developer
      alert(error)//debugger;
    })
  }

  getAllCustomer() {
    this.http.get("https://projectapi.gerasim.in/api/RealEstate/getAllCustomers").subscribe((result: any) => {
      //debugger;
      this.customerList = result.data;
    }, (error: any) => {

    })
  }
}