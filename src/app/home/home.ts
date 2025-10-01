import { Component } from '@angular/core';
import {FormControl, FormGroup, Validators,ReactiveFormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  myform : FormGroup;

  constructor() {
    this.myform = new FormGroup({
      firstName: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
  });
}
OnSubmit(myform: FormGroup) {
  if (this.myform.valid) {
    console.log(this.myform.value);
    alert('Form Submitted Successfully!');
    this.myform.reset();
  } else {
    alert('Please fill out the form correctly.');
    console.log('Form is not valid');
    this.myform.markAllAsTouched();
  }
}
}
