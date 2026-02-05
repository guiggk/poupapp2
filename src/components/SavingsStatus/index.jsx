import { IconSavings } from "../icons";
import { ProgressBar } from "../ProgressBar";

export const SavingsStatus = () => {
  return (
    <div className="flex flex-col gap-4">
      <p className=" text-secondary-income flex gap-2 items-center justify-center leading-txl text-xl">
        <IconSavings /> Economizar
      </p>
      <ProgressBar percent={68}></ProgressBar>
    </div>
  );
};
