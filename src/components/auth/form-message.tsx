interface FormMessageProps {
  message?: string;
}

export const FormMessage = ({ message }: FormMessageProps) => {
  if (!message) return null;

  return (
    <div className="text-sm text-destructive">
      <p>{message}</p>
    </div>
  );
};
