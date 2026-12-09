import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { action } from '@nativescript/core';
import { Toast } from '@nativescript-community/ui-toasts';
import { RecetasService, Receta } from '../services/recetas.service';

@Component({
  selector: 'ns-buscar',
  templateUrl: './buscar.component.html',
})
export class BuscarComponent implements OnInit {
  termino = '';
  listaRecetas: Receta[] = [];

  constructor(
    private recetasService: RecetasService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.listaRecetas = this.recetasService.obtenerRecetas();
  }

  get recetasFiltradas(): Receta[] {
    const q = this.termino.trim().toLowerCase();
    if (!q) {
      return this.listaRecetas;
    }
    return this.listaRecetas.filter(
      (r) =>
        r.titulo.toLowerCase().includes(q) ||
        r.nivel.toLowerCase().includes(q)
    );
  }

  abrirReceta(receta: Receta): void {
    this.routerExtensions.navigate(['/receta', receta.id]);
  }

  refrescarLista(args: any): void {
    const pull = args.object;
    setTimeout(() => {
      const nueva = this.recetasService.agregarSorpresa();
      this.listaRecetas = [...this.recetasService.obtenerRecetas()];
      pull.refreshing = false;
      this.avisar(`Añadida: ${nueva.titulo}`);
    }, 850);
  }

  elegirNivel(receta: Receta): void {
    action({
      title: 'Nivel de dificultad',
      message: `Actual: ${receta.nivel}`,
      cancelButtonText: 'Cancelar',
      actions: ['Fácil', 'Intermedio', 'Avanzado'],
    }).then((opcion) => {
      if (opcion && opcion !== 'Cancelar') {
        receta.nivel = opcion;
        this.avisar(`Dificultad cambiada a ${opcion}`);
      }
    });
  }

  animarFavorito(args: any): void {
    const boton = args.object;
    boton
      .animate({
        scale: { x: 1.35, y: 1.35 },
        rotate: -25,
        backgroundColor: '#f59e0b',
        duration: 400,
      })
      .then(() =>
        boton.animate({
          scale: { x: 1, y: 1 },
          rotate: 0,
          backgroundColor: '#fef3c7',
          duration: 300,
        })
      )
      .then(() => {
        this.avisar('Favorito animado con gesto');
      })
      .catch(() => {
        boton.rotate = 0;
      });
  }

  avisar(texto: string): void {
    Toast.makeText(texto).show();
  }
}
