import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-base-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './base-component.html',
  styleUrl: './base-component.scss'
})
export class BaseComponent {
  mode: 'idle' | 'form' = 'idle';
  formData: any = {};
  linkedinUrl: string = '';

  onCreate() {
    this.formData = {}; // empty
    this.mode = 'form';
  }

  onUpload() {
    // parse resume file (you’ll implement later)
    this.formData = { name: 'Ganesh', title: 'Developer' };
    this.mode = 'form';
  }

  onLinkedIn() {
    // fetch LinkedIn data (future API work)
    this.formData = { name: 'LinkedIn User', title: 'Engineer' };
    this.mode = 'form';
  }
}
