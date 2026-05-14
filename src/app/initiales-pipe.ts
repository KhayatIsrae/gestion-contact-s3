import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initiales',
})
export class InitialesPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
