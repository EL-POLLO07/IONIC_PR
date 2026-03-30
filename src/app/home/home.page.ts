import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule, AlertController, LoadingController, ToastController } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule]
})
export class HomePage implements OnInit {
  personas: any[] = [];
  personaForm: FormGroup;
  loading = false;
  editingId: number | null = null;

  constructor(
    private api: ApiService,
    private fb: FormBuilder,
    private alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    this.personaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      edad: [0, [Validators.required, Validators.min(0), Validators.max(120)]],
      telefono: ['']
    });
  }

  ngOnInit() {
    this.cargarPersonas();
  }

  async cargarPersonas() {
    this.loading = true;
    const loading = await this.loadingCtrl.create();
    await loading.present();

    this.api.obtenerPersonas().subscribe({
      next: (data) => {
        this.personas = data;
        loading.dismiss();
        this.loading = false;
      },
      error: (err) => {
        loading.dismiss();
        this.loading = false;
        this.presentToast('Error cargando personas', 'danger');
      }
    });
  }

  async guardar() {
    if (this.personaForm.invalid) {
      this.presentToast('Completa todos los campos correctamente', 'warning');
      return;
    }

    const data = this.personaForm.value;
    const loader = await this.loadingCtrl.create();

    await loader.present();

    if (this.editingId) {
      this.api.actualizarPersona(this.editingId, data).subscribe({
        next: () => {
          loader.dismiss();
          this.resetForm();
          this.cargarPersonas();
          this.presentToast('Contacto actualizado', 'success');
        },
        error: () => loader.dismiss()
      });
    } else {
      this.api.agregarPersona(data).subscribe({
        next: () => {
          loader.dismiss();
          this.resetForm();
          this.cargarPersonas();
          this.presentToast('Contacto agregado', 'success');
        },
        error: () => loader.dismiss()
      });
    }
  }

  editar(persona: any) {
    this.editingId = persona.id;
    this.personaForm.patchValue(persona);
  }

  async eliminar(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar eliminación',
      message: '¿Estás seguro que quieres eliminar este contacto?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => this.doEliminar(id)
        }
      ]
    });
    await alert.present();
  }

  private async doEliminar(id: number) {
    const loader = await this.loadingCtrl.create();
    await loader.present();

    this.api.eliminarPersona(id).subscribe({
      next: () => {
        loader.dismiss();
        this.cargarPersonas();
        this.presentToast('Contacto eliminado', 'success');
      },
      error: () => loader.dismiss()
    });
  }

  resetForm() {
    this.personaForm.reset();
    this.editingId = null;
  }

  async presentToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color
    });
    await toast.present();
  }
}
