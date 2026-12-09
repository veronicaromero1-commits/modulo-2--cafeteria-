import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptModule,
  NativeScriptFormsModule,
} from '@nativescript/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BuscarComponent } from './buscar/buscar.component';
import { RecetaComponent } from './receta/receta.component';
import { CodigoMinimoDirective } from './directives/codigo-minimo.directive';

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    NativeScriptModule,
    NativeScriptFormsModule,
    AppRoutingModule,
  ],
  declarations: [
    AppComponent,
    BuscarComponent,
    RecetaComponent,
    CodigoMinimoDirective,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
