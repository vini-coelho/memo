export default function Loader() {
  return (
    <div className="inline-block relative w-12 h-12">
      <div className="w-12 h-12 border-2 border-white rounded-full animate-spin relative">
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 border-transparent border-t-accent border-r-accent"></div>
      </div>
    </div>
  );
}
