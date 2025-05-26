import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { z, ZodType } from 'zod';

// Funktion zur Umwandlung des Zod-Schemas in Angular FormBuilder
export default function createFormFromZod(
  fb: FormBuilder,
  schema: z.ZodObject<any>,
  additionalControls: {
    [key: string]: [FormControl | null, Validators[] | FormGroup];

  } = {},
): FormGroup {
  const controls = additionalControls;

  Object.keys(schema.shape).forEach((key) => {
    const field = schema.shape[key];
    const validators = convertZodValidatorsToAngular(fb, field);
    controls[key] = [null, validators];
  });

  return fb.group(controls);
}

// Funktion zur Konvertierung von Zod-Validierungen in Angular-Validatoren
function convertZodValidatorsToAngular(
  fb: FormBuilder,
  zodType: ZodType<any, any, any>,
): Validators[] | FormGroup {
  const validators: Validators[] = [];

  // String-Validierung
  if (zodType instanceof z.ZodString) {
    validators.push(Validators.required);

    // if (zodType._def.minLength) {
    //     validators.push(Validators.minLength(zodType._def.minLength.value));
    // }

    // if (zodType._def.maxLength) {
    //     validators.push(Validators.maxLength(zodType._def.maxLength.value));
    // }
  }

  // Number-Validierung
  if (zodType instanceof z.ZodNumber) {
    validators.push(Validators.required);

    if (zodType._def.checks) {
      zodType._def.checks.forEach((check) => {
        if (check.kind === 'min') {
          validators.push(Validators.min(check.value));
        }
        if (check.kind === 'max') {
          validators.push(Validators.max(check.value));
        }
      });
    }
  }

  // Array-Validierung
  if (zodType instanceof z.ZodArray) {
    const itemValidators = convertZodValidatorsToAngular(fb, zodType._def.type);
    validators.push(Validators.required, arrayValidator(itemValidators));
  }

  // Enum-Validierung
  if (zodType instanceof z.ZodEnum) {
    validators.push(Validators.required);
  }

  // Union-Validierung
  if (zodType instanceof z.ZodUnion) {
    const unionValidators = [];
    zodType._def.options.forEach((option) => {
      const _validators = convertZodValidatorsToAngular(fb, option) as Validators[];
      unionValidators.push(..._validators);
    });
    return unionValidators;
  }

  // Object-Validierung (nested objects)
  if (zodType instanceof z.ZodObject) {
    return createFormFromZod(fb, zodType); // Rekursive Konvertierung für verschachtelte Objekte
  }

  return validators;
}

// Array-Validator für Angular
function arrayValidator(itemValidators: any) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!Array.isArray(value)) {
      return { invalidArray: 'Value is not an array' };
    }

    // Prüfen, ob jedes Element des Arrays den Item-Validator besteht
    for (const item of value) {
      const itemControl = { value: item };
      const errors = itemValidators(itemControl);
      if (errors) {
        return { invalidArrayItem: 'One or more items are invalid' };
      }
    }

    return null;
  };
}
