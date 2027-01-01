import { rescuePin } from "./rescue";
import { formula, dirt } from "./courses";
import { snacks, coast, timeSite } from "./world";

export function atlas(p: { x: number; z: number }, north: boolean) {
  const call = rescuePin();
  const line = (c: typeof formula) =>
    c.samples
      .filter((_, i) => !(i % 2))
      .map((v) => v.x.toFixed(1) + "," + v.z.toFixed(1))
      .join(" ");
  function pin(
    x: number,
    z: number,
    name: string,
    color = "#ffbd51",
    left = false,
  ) {
    return `<circle cx="${x}" cy="${z}" r="8" fill="${color}" stroke="#0a1a2a" stroke-width="3"/><text x="${x + (left ? -14 : 14)}" y="${z + 8}" text-anchor="${left ? "end" : "start"}">${name}</text>`;
  }
  let grid = "";
  for (let x = -200; x <= 200; x += 50) grid += "M" + x + " -650V-15";
  for (let z = -630; z < 0; z += 40) grid += "M-200 " + z + "H200";
  const shore = Array.from({ length: 160 }, (_, i) => {
    const a = (i * Math.PI) / 80;
    return [140 + Math.sin(a) * coast(a), 706 + Math.cos(a) * coast(a)].join(
      ",",
    );
  }).join(" ");
  return `<svg class="atlas" role="img" aria-label="${north ? "Stadt und Nordring mit Zufahrt" : "Offroad, Wald und Bergsee"}" viewBox="${north ? "-530 -680 1015 745" : "-245 -30 730 940"}">
 <rect x="-230" y="-653" width="690" height="1553" fill="#204039" rx="14"/>
 <rect x="-225" y="-650" width="450" height="666" fill="#20354b"/>
 <path d="${grid}" stroke="#52657a" stroke-width="10"/>
 <polygon points="${line(formula)}" stroke="#f4f4ea" stroke-width="17" stroke-linejoin="round" fill="none"/>
 <polygon points="${line(formula)}" stroke="#ec6239" stroke-width="6" stroke-dasharray="14 12" fill="none"/>
 <path d="M0 0V-70H444V-429" stroke="#22e8ee" stroke-width="10" stroke-linejoin="round" fill="none"/>
 <path d="M122 -83l19 13 -19 13M431 -226l13 -19 13 19" fill="none" stroke="white" stroke-width="7"/>
 <polygon points="${line(dirt)}" fill="none" stroke="#d8934a" stroke-width="17" stroke-linejoin="round"/>
 <polygon points="${shore}" fill="#207fa7" stroke="#e9c895" stroke-width="7"/>
 <path d="M444 -70H485M-28 706H-75V577H0V496H381V706H282M381 620H485M146 496V518" stroke="#77cddd" stroke-width="10" fill="none"/>
 <g font-size="26" fill="white" font-weight="800" stroke="#102435" stroke-width="6" paint-order="stroke">
 ${pin(0, 0, "Garage")}${
   north
     ? `
 <rect x="-505" y="-413" width="275" height="285" fill="#204039" stroke="none"/>
 <path d="M-275 -261V-165H-475V-375H-275V-279" fill="#627951" stroke="#bbc695" stroke-width="5"/>
 <path d="M-461 -342H-287" stroke="#34404d" stroke-width="26"/>
 <path d="M-461 -342H-287" stroke="white" stroke-dasharray="9 7" stroke-width="3"/>
 <path d="M0 -270H-307" stroke="#cdf987" stroke-width="9"/>
 ${pin(timeSite.x,timeSite.z,"Zeitmaschine","#38eaca",true)}
 ${pin(-275,-270,"Militärbasis","#c2f577",true)}
 ${pin(444, -429, "Boxengasse", "#21eced", true)}
 <text x="330" y="-30">Ostpark →</text><text x="270" y="-624">Nordring</text>
 ${pin(-25, -330, "WKST")}${pin(25, -50, "Gruselhaus")}
 ${pin(-117,-130,"Krankenhaus","#ff6252",true)}
 ${pin(-75, -210, "Feuerwehr", "#ffbd51", true)}${pin(-33, -210, "Leitstelle", "#53eaff")}${pin(83, -170, "Spielhalle", "#ff47cf", true)}${pin(75, -490, "Polizei")}
 ${pin(125, -170, "Mode")}${pin(-25, -410, "Labor")}
 ${snacks.map(([x, z], i) => pin(x, z, "Imbiss " + (i + 1), "#ff8238")).join("")}`
     : `
 ${pin(13, 316, "Camp", "#ffd335", true)}${pin(38, 25, "Reitstall")}${pin(88, 119, "REVIER")}
 <text x="-210" y="586">Offroad</text><text x="55" y="328">Wald</text><text x="275" y="178">Berge</text>
 ${pin(120, 529, "Aquarium", "#21eced", true)}${pin(146, 535, "See-Shop")}
 ${pin(-27,706,"Fähre","#ffbd51",true)}${pin(281,706,"U-Boot")}<text x="326" y="607">Ostpark →</text>
 <text x="89" y="714">Bergsee</text>`
 }
 ${call && north ? pin(call[0], call[1], "Einsatz", "#ff3a27", call[0] > 100) : ""}
 </g>
 <circle cx="${p.x}" cy="${p.z}" r="13" fill="#00a0ff" stroke="white" stroke-width="6"/></svg>`;
}
