import { Clock, MapPin, Navigation, Wallet } from "lucide-react";
import { Botao } from "@/components/ui/Botao";
import { IconeWhatsApp } from "@/components/ui/IconeWhatsApp";
import { Surgir } from "@/components/ui/Surgir";
import { TituloPrensado } from "@/components/ui/TituloPrensado";
import { horario, site } from "@/data/site";

export function Localizacao() {
  return (
    <section id="localizacao" aria-labelledby="titulo-local" className="relative overflow-clip bg-white">
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="margem py-20 lg:py-32 lg:pr-8">
          <h2 id="titulo-local" className="flex items-center gap-2 text-xl font-bold lg:text-2xl"><MapPin className="size-6 text-coral" aria-hidden /> A chapa fica no Tirol</h2>
          <TituloPrensado as="p" texto="Rua Jundiaí, 432" className="mt-5 text-[clamp(3.2rem,15vw,5.5rem)] leading-[0.98]! lg:text-[clamp(4.4rem,7vw,8.4rem)]" />
          <p className="mt-5 text-xl lg:text-2xl">{site.endereco.bairro}, {site.endereco.cidade}/{site.endereco.uf}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Botao href={site.mapa.rota} tamanho="g" className="max-sm:w-full" sobre="no Google Maps"><Navigation className="size-5" aria-hidden /> COMO CHEGAR</Botao>
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-[0.98rem] text-cinza hover:text-tinta">
              <IconeWhatsApp className="size-4.5" /> <span className="risco">{site.whatsapp.numero}</span><span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl gap-6 border-t-[3px] border-tinta pt-6 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 font-bold"><Clock className="size-5" aria-hidden /> Horário</dt>
              <dd className="mt-1.5 text-cinza">
                {horario ? horario.texto : <>Confira se estamos abertos na <a href={site.pedidos} target="_blank" rel="noopener noreferrer" className="font-semibold text-brasa underline underline-offset-4">página de pedidos<span className="sr-only"> (abre em nova aba)</span></a>.</>}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 font-bold"><Wallet className="size-5" aria-hidden /> Pagamento</dt>
              <dd className="mt-1.5 text-cinza">Dinheiro, Pix, cartão de crédito e de débito.</dd>
            </div>
          </dl>
        </div>

        <Surgir de="direita" className="relative min-h-[26rem] max-lg:mx-5 max-lg:mb-14 lg:my-24">
          <div className="absolute inset-0 overflow-hidden rounded-lg rounded-br-[5rem] bg-gelo lg:rounded-none lg:rounded-tl-lg lg:rounded-bl-[9rem]">
            <p className="absolute inset-0 grid place-items-center p-10 text-center text-cinza">Se o mapa não abrir, use o botão Como chegar.</p>
            <iframe
              title={`Mapa: ${site.endereco.completo}`} src={site.mapa.incorporado} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </Surgir>
      </div>
    </section>
  );
}
