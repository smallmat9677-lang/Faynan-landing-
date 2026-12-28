import Image from "next/image";
import alhai from "@/assets/clients/alhai.svg";
import almurjan from "@/assets/clients/almurjan.svg";
import data from "@/assets/clients/data.svg";
import ecomaster from "@/assets/clients/ecomaster.svg";
import fleetoo from "@/assets/clients/fleetoo.svg";
import hotelPlus from "@/assets/clients/hotel-plus.svg";
import jeetak from "@/assets/clients/jeetak.svg";
import morashid from "@/assets/clients/morashid.svg";
import reeva from "@/assets/clients/reeva.svg";
import virtualGreens from "@/assets/clients/virtual-greens.svg";

const CLIENTS = [
  { src: fleetoo, name: "Fleetoo" },
  { src: data, name: "Data" },
  { src: alhai, name: "Alhai" },
  { src: ecomaster, name: "Ecomaster" },
  { src: reeva, name: "Reeva" },
  { src: hotelPlus, name: "Hotel Plus" },
  { src: morashid, name: "Morashid" },
  { src: jeetak, name: "جيتك" },
  { src: almurjan, name: "Almurjan" },
  { src: virtualGreens, name: "The Virtual Greens" },
];

export function Clients({ title }: { title: string }) {
  return (
    <section className="clients wrap">
      <h2>{title}</h2>
      <ul>
        {CLIENTS.map((client) => (
          <li key={client.name}>
            <Image src={client.src} alt={client.name} unoptimized />
          </li>
        ))}
      </ul>
    </section>
  );
}
