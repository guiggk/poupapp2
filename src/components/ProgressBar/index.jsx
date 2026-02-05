export const ProgressBar = ({ percent }) => {
  return (
    <div className="bg-neutral-darker rounded-lg overflow-hidden w-full h-10">
      <div
        className="bg-primary-highlight flex justify-center text-neutral-darker h-full items-center text-base leading-[120%] transition-all duration-300 ease-in-out"
        style={{ width: `${percent}%` }}
      >
        {percent}%
      </div>
    </div>
  );
};
