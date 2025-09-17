import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { AuthService } from '../auth.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']})
export class RegisterComponent {

  registerForm: FormGroup;
  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.registerForm = this.fb.group({
      username:       ['', Validators.required],
      firstName:      ['', Validators.required],
      lastName:       ['', Validators.required],
      email:          ['', [Validators.required, Validators.email]],
      contactNumber:  ['', Validators.required],
      password:       ['', [Validators.required, Validators.minLength(6)]]
    });
  }



  errorMsg = '';
  successMsg = '';

  onSubmit() {
    if (this.registerForm.invalid) return;

    this.auth.register(this.registerForm.value).subscribe({
      next: () => {
        this.successMsg = 'Uspesno ste se registorvali!';
        this.registerForm.reset();
      },
      error: err => {
        this.errorMsg = err.error?.message || 'Registracija nije uspela.';
      }
    });
  }
}
