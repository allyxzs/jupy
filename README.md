<div align="center">
  <img src="assets/jupy-logo.png" alt="Júpiter e as quatro luas galileanas" width="190" />
  <h1>Jupy — Jovian Explorer</h1>
  <p><strong>Quatro luas. Um gigante. Um sistema inteiro para explorar.</strong></p>
  <p>Simule as órbitas de Io, Europa, Ganimedes e Calisto ao redor de Júpiter.</p>
  <p><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Vite-6.x-9B5DE5?style=flat-square&logo=vite&logoColor=white" alt="Vite" /> <img src="https://img.shields.io/badge/release-v1.0.0-F3B86F?style=flat-square" alt="Versão 1.0.0" /></p>
</div>

<p align="center"><img src="assets/jupy-preview.png" alt="Prévia do explorador do sistema de Júpiter" width="920" /></p>

> Mais um mundo da família Sunny: um pequeno sistema planetário esperando para ser descoberto.

## Explore o sistema joviano

Jupy é um laboratório interativo no navegador para conhecer as quatro grandes luas de Júpiter. Avance o relógio do sistema e veja cada lua percorrer sua órbita em velocidades diferentes. Selecione uma delas para explorar seu período orbital, distância média e características marcantes.

## O que você pode fazer

- **Simular as quatro órbitas:** Io, Europa, Ganimedes e Calisto se movem com base em seus períodos orbitais.
- **Controlar o tempo:** use o slider ou reproduza e pause a animação do sistema.
- **Explorar cada lua:** escolha uma ficha interativa com dados e curiosidades.
- **Descobrir o gigante:** conheça fatos sobre a rotação rápida e a atmosfera de Júpiter.
- **Usar em qualquer tela:** layout responsivo para desktop e dispositivos móveis.

<p align="center"><img src="assets/jupy-orbits.gif" alt="As quatro luas galileanas orbitando Júpiter" width="860" /></p>

## O modelo orbital

Para uma demonstração visual intuitiva, cada lua percorre uma órbita circular simplificada. Sua posição angular muda com o tempo segundo o período orbital publicado:

```text
ângulo(t) = ângulo inicial + 2π × (tempo / período orbital)
x = centro_x + raio_visual × cos(ângulo)
y = centro_y + raio_visual × fator_vertical × sin(ângulo)
```

Os períodos usados são os da ficha de satélites do NASA NSSDC. A animação acelera o tempo para tornar os movimentos fáceis de observar. Órbitas, distâncias e tamanhos **não estão em escala**; a simulação não pretende substituir uma efeméride astronômica.

## Dados orbitais de referência

| Lua | Semieixo maior | Período orbital |
| --- | ---: | ---: |
| Io | 421.800 km | 1,769138 dias |
| Europa | 671.100 km | 3,551181 dias |
| Ganimedes | 1.070.400 km | 7,154553 dias |
| Calisto | 1.882.700 km | 16,689017 dias |

Fonte: [NASA NSSDC — Jovian Satellite Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/joviansatfact.html). Para fatos gerais sobre o planeta, consulte [NASA — Jupiter Facts](https://science.nasa.gov/jupiter/jupiter-facts/).

## Tecnologia escolhida

**TypeScript + Vite** funciona bem para este explorador porque mantém a simulação e a interface em código tipado, com carregamento rápido e uma build estática leve. O app funciona localmente no navegador e não precisa de backend ou chave de API.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Para criar e visualizar a versão otimizada:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
Jupy/
├── assets/          # Logo, prévia da interface e GIF orbital
├── src/
│   ├── main.ts      # Simulação orbital e fichas das luas
│   └── style.css    # Tema visual responsivo
├── index.html
├── package.json
└── README.md
```

## Acessibilidade e privacidade

Os controles são elementos nativos e rotulados; a seleção de lua comunica qual aba está ativa. A animação contínua do planeta respeita a preferência de movimento reduzido. O Jupy não coleta nem envia dados pessoais.

---

<div align="center"><sub>Feito para explorar mais longe. Parte da família Sunny ☀️🌙🌍♀️☿♂️</sub></div>
