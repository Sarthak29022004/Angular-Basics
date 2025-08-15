import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../Services/department.service';
import { AlertComponent } from '../Reusable_ Component/alert/alert.component';

@Component({
  selector: 'app-post-api',
  standalone: true,
  imports: [FormsModule, AlertComponent],
  templateUrl: './post-api.component.html',
  styleUrl: './post-api.component.css'
})
export class PostApiComponent implements OnInit {
  deptList: any[] = [];
  deptObj: any =
    {
      "departmentId": 0,
      "departmentName": "",
      "departmentLogo": ""
    }
  http = inject(HttpClient);

  ngOnInit(): any {
    this.getDept();
  }

  constructor(private deptSrv: DepartmentService){}


  // onSave() {
    // debugger
  //   this.http.post("https://projectapi.gerasim.in/api/Complaint/AddNewDepartment", this.deptObj).subscribe((res: any) => {
      // debugger
  //     if (res.result) {
        // debugger
  //       alert("Department Created Successfully");
  //       this.getDept();
  //     } else {
        // debugger
  //       alert(res.message)
  //     }
  //   })
  // }

  onSave(){
    // debugger
    this.deptSrv.addDept(this.deptObj).subscribe((res:any)=>{ //don't use deptList, use deptObj
      // debugger
      if(res.result){
        // debugger
        alert("Department Created Successfully");
        // debugger
        this.getDept();
      } else{
        alert(res.message);
      }
    })
  }


//=============================================================================================================================================
  // getDept() {
    // debugger
  //   this.http.get("https://projectapi.gerasim.in/api/Complaint/GetParentDepartment").subscribe((res: any) => {
      // debugger
  //     this.deptList = res.data;
  //   })
  // }

  getDept(){
    // debugger
    this.deptSrv.getAllDept().subscribe((res:any)=>{
      // debugger
      this.deptList = res.data;
    })
  }  

  //==============================================================================================================

  onEdit(data: any) {
    this.deptObj = data;
  }

  onUpdate() {
    this.http.post("https://projectapi.gerasim.in/api/Complaint/UpdateDepartment", this.deptObj).subscribe((res: any) => {
      if (res.result) {
        alert("Department Updated Successfully");
      } else {
        alert(res.message)
      }
    })
  }

  onDelete(id: number) {
    const isDelete = confirm("are you sure Want to delete");
    if (isDelete) {
      this.http.delete("https://projectapi.gerasim.in/api/Complaint/DeletedepartmentBydepartmentId?departmentId=" + id).subscribe((res: any) => {
        if (res.result) {
          alert("Department Deleted Successfully");
          this.getDept();
        } else {
          alert(res.message);
        }
      })
    }
  }
}