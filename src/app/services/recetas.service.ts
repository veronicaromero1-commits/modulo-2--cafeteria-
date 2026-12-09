import { Injectable } from '@angular/core';

export interface Receta {
  id: number;
  titulo: string;
  nivel: string;
  preparacion: string;
}

@Injectable({ providedIn: 'root' })
export class RecetasService {
  private recetas: Receta[] = [
    {
      id: 1,
      titulo: 'Matcha Latte Helado',
      nivel: 'Fácil',
      preparacion: 'Batir té matcha ceremonial con agua tibia, agregar hielo y leche fría.',
    },
    {
      id: 2,
      titulo: 'Tostadas de Aguacate y Huevo',
      nivel: 'Fácil',
      preparacion: 'Tostar pan artesanal, untar aguacate sazonado y coronar con huevo poché.',
    },
    {
      id: 3,
      titulo: 'Bowl de Frutos Rojos y Avena',
      nivel: 'Intermedio',
      preparacion: 'Cocer avena con canela y servir con fresas, moras y semillas de chía.',
    },
  ];

  obtenerRecetas(): Receta[] {
    return this.recetas;
  }

  obtenerPorId(id: number): Receta | undefined {
    return this.recetas.find((r) => r.id === id);
  }

  agregarSorpresa(): Receta {
    const id = this.recetas.length + 1;
    const nombres = ['Smoothie de Mango', 'Croissant Relleno', 'Café Cold Brew', 'Waffles de Canela'];
    const niveles = ['Fácil', 'Intermedio', 'Avanzado'];
    const nueva: Receta = {
      id,
      titulo: `${nombres[id % nombres.length]} #${id}`,
      nivel: niveles[id % niveles.length],
      preparacion: 'Receta nueva incorporada al deslizar hacia abajo.',
    };
    this.recetas.unshift(nueva);
    return nueva;
  }
}
