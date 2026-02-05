import Logo from "../../assets/logo.svg";

export const Aside = () => {
  return (
    <aside className="bg-neutral-header max-w-[282px] min-h-screen py-20 px-10 flex flex-col gap-[56px] ">
      <img src={Logo} alt="Logo do Poupapp" />
      <p className="text-neutral-text text-[13px] leading-[120%]">
        Desenvolvido por Alura. Projeto fictício sem fins comerciaís
      </p>
    </aside>
  );
};
