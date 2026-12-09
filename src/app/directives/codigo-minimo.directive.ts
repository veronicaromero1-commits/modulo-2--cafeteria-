import { Directive, Input } from '@angular/core';
import {
  NG_VALIDATORS,
  Validator,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

@Directive({
  selector: '[appCodigoMinimo]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: CodigoMinimoDirective,
      multi: true,
    },
  ],
})
export class CodigoMinimoDirective implements Validator {
  @Input('appCodigoMinimo') minChars = 3;

  validate(control: AbstractControl): ValidationErrors | null {
    const valor = control.value ? String(control.value).trim() : '';
    if (valor.length > 0 && valor.length < this.minChars) {
      return {
        codigoMinimo: {
          minimo: this.minChars,
          actual: valor.length,
        },
      };
    }
    return null;
  }
}
