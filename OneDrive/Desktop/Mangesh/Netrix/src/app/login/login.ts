import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgClass,NgIf } from '@angular/common'; 
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, RouterOutlet,NgClass,NgIf],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  loginForm: FormGroup;
  submitted = false;
  errorMessage = '';
  successMessage = '';
  loading = false;

  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router) {

    this.loginForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/)
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8)
        ]
      ]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.loading = true;

    if (this.loginForm.invalid) {
      this.errorMessage = 'Please fix the errors above!';
      this.loading = false;
      return;
    }

    const { email, password } = this.loginForm.value;

    setTimeout(() => {
      this.loading = false;

      // Correct credentials?
      if (email === 'mangesh@gmail.com' && password === '12345678') {
        console.log('Signup Data:', this.loginForm.value);
        this.router.navigate(['/dashboard']);
      } else {
        this.successMessage = 'Valid email and password!';
      }

    }, 1200);

  }

}
