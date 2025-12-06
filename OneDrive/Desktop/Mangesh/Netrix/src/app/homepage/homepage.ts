import { Component} from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  constructor(private router:Router){}
   goToLogin() {
    // Add routing logic
    this.router.navigate(["/login"])
  }

  goToSignup() {
    // Add routing logic
    this.router.navigate(["/signup"])
  }

  getStarted() {
    // redirect to signup or login
    this.router.navigate(["/login"])
  }

}
