import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class Registro {
  nombre: string = '';
  correo: string = '';
  contrasena: string = '';
  confirmarContrasena: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  registrarUsuario() {
    if (!this.nombre || !this.correo || !this.contrasena || !this.confirmarContrasena) {
      alert('Por favor llena todos los campos');
      return;
    }

    // ✅ Validación de formato de correo
    const correoValido = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!correoValido.test(this.correo)) {
      alert('Por favor ingresa un correo electrónico válido (ejemplo@dominio.com)');
      return;
    }

    if (this.contrasena !== this.confirmarContrasena) {
      alert('Las contraseñas no coinciden');
      return;
    }

    const usuario = {
      nombre: this.nombre,
      correo: this.correo,
      contrasena: this.contrasena
    };

    this.http.post('http://localhost:3000/registro', usuario).subscribe({
      next: (res: any) => {
        alert(res.message || 'Registro exitoso 🎉');

        // 🧹 Limpiar campos automáticamente
        this.nombre = '';
        this.correo = '';
        this.contrasena = '';
        this.confirmarContrasena = '';

        // ⏳ Espera breve antes de ir al login (opcional)
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 500); // medio segundo de espera

      },
      error: (err) => {
        alert(err.error?.message || 'Error al registrar usuario');
      }
    });
  }

  irALogin() {
    this.router.navigate(['/login']);
  }
}
