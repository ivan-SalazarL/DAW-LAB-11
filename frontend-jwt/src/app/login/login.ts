import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule], // Importante para la versión moderna
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  username = '';
  password = '';
  productos: any = [];

  constructor(private auth: AuthService, private http: HttpClient){}

  login() {
    const data = { username: this.username, password: this.password };
    
    this.auth.login(data).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.access);
        alert('¡Login correcto! Token guardado en tu navegador.');
      },
      error: (err) => {
        alert('Error: Usuario o contraseña incorrectos.');
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.productos = []; // Limpiamos la pantalla
    alert('Sesión cerrada correctamente.');
  }

  obtenerProductos() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    this.http.get('http://127.0.0.1:8000/api/productos/', { headers }).subscribe({
      next: (data: any) => {
        this.productos = data;
      },
      error: (err) => {
        if (err.status === 401) {
          alert('Tu sesión ha expirado o no estás logueado. Inicia sesión nuevamente.');
          this.logout();
        }
      }
    });
  }
}