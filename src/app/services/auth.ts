import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = 'http://localhost:3000';

  // --------------------------
  // NUEVO: Observable de login
  // --------------------------
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.estaLogueado());
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient) {}

  // --------------------------
  // LOGIN
  // --------------------------
  login(data: any): Observable<any> {
    return this.http.post(`${this.api}/login`, data);
  }

  // --------------------------
  // REGISTRO
  // --------------------------
  registro(data: any): Observable<any> {
    return this.http.post(`${this.api}/registro`, data);
  }

  // --------------------------
  // TOKEN
  // --------------------------
  guardarToken(token: string) {
    localStorage.setItem('token', token);
    this.isLoggedInSubject.next(true);
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  estaLogueado(): boolean {
    return !!localStorage.getItem('token');
  }

  // --------------------------
  // NUEVO: Usado por Navbar
  // --------------------------
  logout() {
    localStorage.removeItem('token');
    this.isLoggedInSubject.next(false);
  }

  // Compatibilidad por si usas cerrarSesion en otro componente
  cerrarSesion() {
    this.logout();
  }
}
