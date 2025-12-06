import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf,NgClass],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {

  signupForm: FormGroup;
  submitted = false;

  // UI helpers
  showPassword = false;
  showConfirmPassword = false;
  shake = false;

  constructor(private fb: FormBuilder, private router: Router) {

    this.signupForm = this.fb.group({
      name: ['', Validators.required],

      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/)  // Gmail-only
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8)
        ]
      ],

      confirmPassword: ['', Validators.required]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  submitSignup() {
    this.submitted = true;

    // Shake animation when invalid
    if (this.signupForm.invalid || this.signupForm.value.password !== this.signupForm.value.confirmPassword) {
      this.shake = true;
      setTimeout(() => (this.shake = false), 500);
      return;
    }

    // Success → log user data
    console.log('Signup Data:', this.signupForm.value);

    // Navigate to Login
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 800);
  }
}
