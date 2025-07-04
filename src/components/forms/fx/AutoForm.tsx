import { useForm, Controller } from 'react-hook-form';
import { ZodType, z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

interface AutoFormProps<T> {
  schema: ZodType<T>;
  onSubmit: (data: T) => void;
}

export function AutoForm<T>({ schema, onSubmit }: AutoFormProps<T>) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<T>({
    resolver: zodResolver(schema),
  });

  const shape = (schema as z.ZodObject<any>).shape;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {Object.entries(shape).map(([key, field]) => {
        const isOptional = field.isOptional?.() ?? false;

        return (
          <div key={key} className="flex flex-col">
            <label htmlFor={key} className="capitalize">
              {key.replace(/_/g, ' ')}
            </label>

            <Controller
              name={key as keyof T}
              control={control}
              render={({ field }) => {
                const inputType = field.value instanceof Number ? 'number' : 'text';
                return (
                  <input
                    {...field}
                    type={inputType}
                    className="border px-3 py-2 rounded"
                  />
                );
              }}
            />

            {errors[key as keyof T] && (
              <span className="text-red-500 text-sm">
                {(errors[key as keyof T]?.message as string) || 'Invalid'}
              </span>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit
      </button>
    </form>
  );
}
