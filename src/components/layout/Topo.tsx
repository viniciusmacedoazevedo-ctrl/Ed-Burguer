import { ChefEd, type Pose } from "@/components/mascote/ChefEd";
import { Derretido } from "@/components/ui/Derretido";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";

/** Abertura das páginas internas, no mesmo coral que derrete da inicial. */
export function Topo({ titulo, pose, descricaoEd }: { titulo: string; pose: Pose; descricaoEd: string }) {
  return (
    <section className="relative z-10 bg-coral text-tinta">
      <div aria-hidden className="absolute inset-0 overflow-clip">
        <div className="absolute left-[78%] top-1/2 aspect-square w-[max(90vw,60rem)] -translate-x-1/2 -translate-y-1/2 opacity-25"><div className="size-full animate-[girar_90s_linear_infinite] bg-brasa [mask:url(/marca/sol.svg)_center/contain_no-repeat]" /></div>
      </div>
      <div className="margem relative mx-auto grid max-w-[100rem] grid-cols-[minmax(0,1fr)_auto] items-end gap-2 overflow-x-clip pt-32 lg:pt-44">
        <TituloPrensado as="h1" texto={titulo} className="pb-10 text-[11vw] leading-[0.94]! text-white lg:pb-16 lg:text-[clamp(5rem,9vw,10.5rem)] [filter:drop-shadow(0_0.05em_0_#161616)]" />
        <Surgir de="baixo" className="-mr-2 w-28 self-end sm:w-48 lg:mr-0 lg:w-80"><ChefEd pose={pose} titulo={descricaoEd} className="block w-full" /></Surgir>
      </div>
      <Derretido cor="#d9643f" />
    </section>
  );
}
