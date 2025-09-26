import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

  onSubmit(courseForm: NgForm) {
    if (courseForm.valid) {
      console.log('Form Submitted!', courseForm.value);
      alert('Course added successfully!');
      courseForm.resetForm();
    }
    else {
      console.log('Form not valid');
    }
  }

}
