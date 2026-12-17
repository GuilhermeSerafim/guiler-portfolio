import { expect, it } from "vitest";
import { getProjects } from "../../src/data";

const rows = [
  [
    "georisk",
    "Desenvolvi a triagem de exposição a inundações para equipes de saneamento.",
    "Regras em Python calculam o indicador. A IA explica o resultado.",
    "I built a workflow to screen water and wastewater sites for flood exposure.",
    "Python rules calculate the indicator. AI explains the result.",
  ],
  [
    "orbcommu",
    "Fila de espera para comunidades no WhatsApp.",
    "Se duas pessoas da equipe convidam o mesmo candidato ao mesmo tempo, o sistema reserva uma única vaga.",
    "A waiting list for WhatsApp communities.",
    "If two team members invite the same applicant at once, the system reserves just one spot.",
  ],
  [
    "seven-tools",
    "Desenvolvi interfaces e APIs para qualificar leads.",
    "A IA interpreta a conversa. A pontuação segue as regras de cada empresa.",
    "I built interfaces and APIs for lead qualification.",
    "AI interprets the conversation. Each company’s rules determine the score.",
  ],
  [
    "playsenac",
    "Em equipe, desenvolvi a interface de reserva de quadras.",
    "A lista de reservas se atualiza a cada alteração, sem recarregar a página.",
    "I worked on the booking interface for a team project to reserve sports courts.",
    "The booking list updates after each change without a page reload.",
  ],
  [
    "mesa",
    "Criei a página de inscrição da Mesa de Negócios.",
    "No celular, o formulário abre direto. No computador, ele abre sobre a página.",
    "I built the application page for Mesa de Negócios.",
    "The form opens directly on mobile and in a dialog on desktop.",
  ],
] as const;

it.each(rows)("shows the reviewed decision for %s", (id, pt, ptChoice, en, enChoice) => {
  const get = (locale: "pt-BR" | "en") => getProjects(locale).find(p => p.id === id);
  expect(get("pt-BR")).toMatchObject({ description: pt, decisionSummary: ptChoice });
  expect(get("en")).toMatchObject({ description: en, decisionSummary: enChoice });
});

it("keeps stage, ownership and limits intact", () => {
  const pt = getProjects("pt-BR");
  expect(pt.map(p => p.id)).toEqual(rows.map(row => row[0]));
  expect(pt.find(p => p.id === "playsenac")?.stage).toBe("Projeto em equipe");
  expect(pt.find(p => p.id === "seven-tools")?.stage).toContain("implementação parcial");
  expect(pt[0].decisions.join(" ")).toContain("5 km");
  for (const project of [...pt, ...getProjects("en")]) {
    if (project.category !== "IA aplicada") {
      expect(project.decisionSummary).not.toMatch(/\b(IA|AI)\b/);
    }
  }
});
