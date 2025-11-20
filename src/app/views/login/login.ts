import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  entrar() {
    if (!this.email || !this.password) {
      alert('Por favor ingresa tu correo y contraseña');
      return;
    }

    const datos = {
      correo: this.email,
      contrasena: this.password  // ✔ debe llamarse contrasena
    };

    this.http.post('http://localhost:3000/login', datos).subscribe({
      next: (res: any) => {
        alert(res.message || 'Inicio de sesión exitoso 🎉');

        // ✔ Guardar token para activar AuthGuard
        if (res.token) {
          localStorage.setItem('token', res.token);
        } else {
          alert('Error: el servidor no devolvió un token');
          return;
        }

        // ✔ Redirigir correctamente
        this.router.navigate(['/home']);
      },

      error: (err) => {
        alert(err.error?.error || 'Correo o contraseña incorrectos');
      }
    });
  }

  irARegistro() {
    this.router.navigate(['/registro']);
  }
}
