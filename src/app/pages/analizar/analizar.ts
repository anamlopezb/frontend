import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalisisService } from '../../services/analisis';
import { NgZone, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-analizar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analizar.html',
  styleUrl: './analizar.css'

})
export class AnalizarComponent {

  file!: File;
  resultado: any = null;
  loading = false;

  constructor(private service: AnalisisService,   private cdr: ChangeDetectorRef, private ngZone: NgZone
) {}

  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.file = input.files[0];
    }
  }

  analizar(): void {


    if (!this.file) {
      alert('Seleccione un archivo PDF');
      return;
    }

    this.loading = true;
    this.resultado = null;

    this.service
      .analizarArchivo(this.file)
      .subscribe({
        next: (res) => {
          this.resultado = res;
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error al analizar PDF', err);
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }
}