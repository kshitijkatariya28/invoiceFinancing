// 'use client';

// import { Input } from '@/components/ui/Input';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { Controller, Path, useForm } from 'react-hook-form';
// import { z, ZodObject, ZodRawShape } from 'zod';

// interface AutoFormProps<T extends ZodRawShape> {
//   schema: ZodObject<T>;
//   onSubmit: (data: z.infer<ZodObject<T>>) => void;
// }

// export function AutoForm<T extends ZodRawShape>({ schema, onSubmit }: AutoFormProps<T>) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<z.infer<typeof schema>>({
//     resolver: zodResolver(schema),
//   });

//   const shape = schema.shape;

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//       {Object.entries(shape).map(([key]) => {
//         return (
//           <div key={key} className="flex flex-col">
//             <label htmlFor={key} className="capitalize">
//               {key.replace(/_/g, ' ')}
//             </label>

//             <Controller
//               name={key as Path<z.infer<typeof schema>>}
//               control={control}
//               render={({ field }) => {
//                 const inputType =
//                   field.value !== undefined && typeof field.value === 'number'
//                     ? 'number'
//                     : 'text';
//                 return (
//                   <Input
//                     {...field}
//                     value={field.value as string | number | undefined}
//                     type={inputType}
//                     className="border px-3 py-2 rounded"
//                   />
//                 );
//               }}
//             />

//             {errors[key as keyof typeof errors] && (
//               <span className="text-red-500 text-sm">
//                 {(errors[key as keyof typeof errors]?.message as string) || 'Invalid'}
//               </span>
//             )}
//           </div>
//         );
//       })}

//       <button
//         type="submit"
//         className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//       >
//         Submit
//       </button>
//     </form>
//   );
// }

import { Input } from '@/components/ui/Input';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, Path, useForm } from 'react-hook-form';
// import { z, ZodTypeAny, ZodObject } from 'zod';
import { z,  ZodObject } from 'zod';

interface AutoFormProps<T extends ZodObject<any>> {
  schema: T;
  onSubmit: (data: z.infer<T>) => void;
}

export function AutoForm<T extends ZodObject<any>>({ schema, onSubmit }: AutoFormProps<T>) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<T>>({
    resolver: zodResolver(schema),
  });

  // We know schema is ZodObject, so we can access .shape safely
  const shape = schema.shape;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {Object.entries(shape).map(([key, fieldSchema]) => (
        <div key={key} className="flex flex-col">
          <label htmlFor={key} className="capitalize">
            {key.replace(/_/g, ' ')}
          </label>

          <Controller
            name={key as Path<z.infer<T>>}
            control={control}
            render={({ field }) => {
              const inputType =
                (fieldSchema as any)._def.typeName === 'ZodNumber' ? 'number' : 'text';

              return (
                <Input
                  {...field}
                  value={field.value as string | number | undefined}
                  type={inputType}
                  className="border px-3 py-2 rounded"
                />
              );
            }}
          />

          {errors[key as keyof typeof errors] && (
            <span className="text-red-500 text-sm">
              {(errors[key as keyof typeof errors]?.message as string) || 'Invalid'}
            </span>
          )}
        </div>
      ))}

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit
      </button>
    </form>
  );
}
