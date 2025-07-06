import { toast as hotToast } from 'react-hot-toast';

export const toast = ({
  title,
  description,
  variant = 'default',
}: {
  title: string;
  description: string;
  variant?: 'default' | 'destructive' | 'success';
}) => {
  hotToast.custom((t) => (
    <div
      className={`max-w-md w-full bg-white border shadow-lg rounded-lg p-4 ${
        variant === 'destructive' ? 'border-red-500' : 'border-green-500'
      }`}
      onClick={() => hotToast.dismiss(t.id)}
    >
      <p className="font-semibold">{title}</p>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  ));
};
