import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { RecetasService, Receta } from '../services/recetas.service';

@Component({
  selector: 'ns-receta',
  templateUrl: './receta.component.html',
})
export class RecetaComponent implements OnInit {
  receta: Receta | undefined;

  constructor(
    private route: ActivatedRoute,
    private recetasService: RecetasService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.receta = this.recetasService.obtenerPorId(id);
  }

  regresar(): void {
    this.routerExtensions.back();
  }
}
