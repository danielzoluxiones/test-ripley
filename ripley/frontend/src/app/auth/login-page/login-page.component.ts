import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/apiauth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports:[CommonModule, ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  title: string = 'Aplicación de Test';

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  constructor(private router: Router){}

  loginForm = this.fb.group({
    email:['',[Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  })


  onSubmit() {
    console.log(this.loginForm.value)
    console.log(this.loginForm.valid)

    if(this.loginForm.valid) {
      const {email, password} = this.loginForm.value;

      this.authService.login(email!, password!).subscribe({
        next: (res) => {
          console.log('Login exitoso', res);
            console.log('fin');
          localStorage.setItem('token', res);
          this.router.navigate(['/user']);
        
        },
        error: (err) => {
          console.error('Error en login',err);
        }
      })
    }
  }
}
