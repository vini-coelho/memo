interface Props extends React.HTMLAttributes<HTMLDivElement> {
  frontText: string;
  backText: string;
  isFlipped?: boolean;
}

export default function FlashCard({
  frontText,
  backText,
  isFlipped = false,
  ...rest
}: Props) {
  const baseClasses =
    "flex flex-col items-center justify-center h-[30vh] w-full sm:w-auto p-4 rounded-lg shadow-md hover:cursor-pointer transition-all";

  const variantClasses = {
    primary: "bg-secondary",
    secondary: "bg-accent",
  };

  return (
    <div
      className={`${baseClasses} ${
        variantClasses[isFlipped ? "secondary" : "primary"]
      }`}
      {...rest}
    >
      <h1 className="text-3xl font-bold tracking-tight text-light select-none">
        {isFlipped ? backText : frontText}
      </h1>
    </div>
    // <div className="perspective-[1000px] w-64 h-40">
    //   <div className="relative w-full h-full transition-transform duration-500 preserve-3d hover:rotate-y-180">
    //     <div className="absolute w-full h-full bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl [backface-visibility:hidden]">
    //       Front of Card
    //     </div>

    //     <div className="absolute w-full h-full bg-green-500 rounded-lg flex items-center justify-center text-white text-xl rotate-y-180 backface-visible">
    //       Back of Card
    //     </div>
    //   </div>
    // </div>
  );
}
