import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe, CommonModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {

  studentForm: FormGroup;

  constructor() {
    this.studentForm = new FormGroup({
      firstName: new FormControl("", [Validators.required, Validators.minLength(4), Validators.pattern('[a-zA-Z ]*')]),
      lastName: new FormControl("", [Validators.required, Validators.minLength(4)]),
      userName: new FormControl("", [Validators.email]),
      city: new FormControl("", [Validators.required]),
      state: new FormControl("", Validators.required),
      zipCode: new FormControl("", Validators.required),
      isAcceptTerms: new FormControl()
    });
  }

  formValue: any;
  onSave() {
    this.formValue = this.studentForm.value;
  }
}
