import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage implements OnInit {

  personas: any[] = [];
  nombre: string = '';
  edad: number = 0;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.cargarPersonas();
  }

  cargarPersonas() {
    this.api.obtenerPersonas().subscribe((data: any) => {
      this.personas = data;
    });
  }

  guardar() {
    this.api.agregarPersona({
      nombre: this.nombre,
      edad: this.edad
    }).subscribe(() => {
      this.nombre = '';
      this.edad = 0;
      this.cargarPersonas();
    });
  }
}