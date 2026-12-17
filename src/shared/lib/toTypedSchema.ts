import type { TypedSchema, TypedSchemaError } from 'vee-validate';
import type { z } from 'zod';

export function toTypedSchema<S extends z.ZodType<object, object>>(
  schema: S,
): TypedSchema<z.input<S>, z.output<S>> {
  return {
    __type: 'VVTypedSchema',
    async parse(values) {
      const result = await schema.safeParseAsync(values);
      if (result.success) return { value: result.data, errors: [] };

      const errors: Record<string, TypedSchemaError> = {};
      for (const issue of result.error.issues) {
        const path = issue.path.join('.');
        errors[path] ??= { path, errors: [] };
        errors[path].errors.push(issue.message);
      }
      return { errors: Object.values(errors) };
    },
  };
}
