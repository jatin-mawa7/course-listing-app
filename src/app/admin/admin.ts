import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  cover!: string;
  cover_file: any;
  model = {
    title: '',
    description: '',
  };
  onSubmit(courseForm: NgForm) {
    if (courseForm.valid) {
      console.log('Form Submitted!', courseForm.value);
      alert('Course added successfully!');
      courseForm.resetForm();
    }
    else {
      alert('Please fill out the form correctly.');
      console.log('Form not valid');
      courseForm.control.markAllAsTouched();
    }
  }
  OnFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.cover_file = file;
      const reader = new FileReader();
      console.log(reader);
      reader.onload= ()=>{
        const dataUrl = reader.result!.toString();
        this.cover = dataUrl;
        console.log('image:',this.cover);
      }
      reader.readAsDataURL(file);
    }
    else {
      console.log('No file selected');
    } 
  }

}
