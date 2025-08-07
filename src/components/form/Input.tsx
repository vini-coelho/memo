import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  error: string | undefined;
  isDirty?: boolean;
}

export default function Input({ error, isDirty, ...rest }: Props) {
  const baseClasses =
    "p-4 border border-gray-300 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-main";
  const dirtyClasses = isDirty && !error ? "border-yellow-100" : "";
  const errorClasses = error ? "border-red-500" : "";

  return (
    <div className="flex flex-col w-full">
      <input
        {...rest}
        className={`${baseClasses} ${dirtyClasses} ${errorClasses}`}
      />
      {error && <span className="text-red-200">{error}</span>}
    </div>
  );
}
