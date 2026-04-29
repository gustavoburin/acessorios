/**
 * Mapeamento de imagens reais do site Chevrolet para os acessórios do Spark EUV
 * Fonte: https://www.chevrolet.com.br/eletrico/spark-euv/acessorios
 * Extraído via automação do Chrome em 2026-04-28
 *
 * Chave: partNumber principal do produto
 * Valor: URL da imagem no CDN oficial da Chevrolet Brasil
 */

const BASE = 'https://www.chevrolet.com.br/content/dam/chevrolet/south-america/brazil/portuguese/index/visid/crossovers-and-suvs/2026-spark-euv';

export const chevroletImageMap: Record<string, string> = {

  // ─── APARÊNCIA (/appearance/) ────────────────────────────────────────────
  // Frisos de porta — disponíveis em 5 cores; foto mostra Azul Atlântico
  '98556390': `${BASE}/appearance/01-98555960.jpg`,  // Branco Summit
  '98555959': `${BASE}/appearance/01-98555960.jpg`,  // Branco Cupuaçu
  '98555960': `${BASE}/appearance/01-98555960.jpg`,  // Azul Atlântico (foto ref)
  '98555961': `${BASE}/appearance/01-98555960.jpg`,  // Preto Ouro Negro
  '98555963': `${BASE}/appearance/01-98555960.jpg`,  // Cinza Redentor

  // Iluminação interna LED RGB (ambiente/atmosfera)
  '98555721': `${BASE}/appearance/02-98555721.jpg`,

  // Aerofólio traseiro
  '98556122': `${BASE}/appearance/03-98556122.jpg`,

  // Kit de para-barros
  '98556116': `${BASE}/appearance/01-98556116.jpg`,

  // Rolo de película envelopamento transparente fosco
  '98554685': `${BASE}/appearance/02-98554685.jpg`,

  // Saias laterais
  '98556125': `${BASE}/appearance/05-98556125.jpg`,

  // Luz de cortesia com logo Chevrolet (2 refs = dianteira/traseira)
  '98555725': `${BASE}/appearance/04-98555725.jpg`,
  '98555542': `${BASE}/appearance/04-98555725.jpg`,

  // Rolo de película envelopamento preto alto brilho
  '98554684': `${BASE}/appearance/03-98554684.jpg`,

  // Soleira de porta em alumínio
  '26244612': `${BASE}/appearance/06-26244612.jpg`,

  // Kit de adesivos Activ Trail Motion
  '98556556': `${BASE}/appearance/01-98555960.jpg`,

  // Soleiras para portas dianteiras (série Activ)
  '98556239': `${BASE}/appearance/06-26244612.jpg`,

  // ─── CONFORTO (/conforto/) ────────────────────────────────────────────────
  // Calha de chuva
  '98555883': `${BASE}/conforto/01-98555883.jpg`,

  // Jogo de tapetes de cabine de carpete
  '98555626': `${BASE}/conforto/02-98555626.jpg`,

  // Organizador / bandeja de porta-malas
  '98550838': `${BASE}/conforto/03-98550838.jpg`,

  // Kit PPF — película de proteção do capô
  '98554680': `${BASE}/conforto/04-98554680.jpg`,

  // Proteção de pintura maçaneta
  '98550851': `${BASE}/conforto/5-prote%C3%A7%C3%A3o-de-pintura-ma%C3%A7aneta/01-98550851.jpg`,

  // ─── GERENCIAMENTO DE CARGA (/cargo-management/) ─────────────────────────
  // Bagageiro frontal — dual box
  '98555736': `${BASE}/cargo-management/01-98555736.jpg`,

  // Cobertura do porta-malas
  '98556187': `${BASE}/cargo-management/02-98556187.jpg`,

  // Plataforma rígida de porta-malas com caixa organizadora integrada
  '98555627': `${BASE}/cargo-management/03-98555627.jpg`,

  // Bolsa organizadora dobrável premium (cooler + guarda-chuva)
  '98554139': `${BASE}/cargo-management/04-98554139.jpg`,

  // Bolsa organizadora
  '98550921': `${BASE}/cargo-management/05-98550921.jpg`,

  // Bolsa organizadora pequena (1 bag, 1 bolsa térmica, 2 divisórias)
  '98553210': `${BASE}/cargo-management/06-98553210.jpg`,

  // Rede de conveniência para banco — fixação corpo do banco
  '98594039': `${BASE}/cargo-management/07-98594039.jpg`,

  // Rede de conveniência para banco — fixação encosto de cabeça
  '98594040': `${BASE}/cargo-management/08-98594040.jpg`,

  // ─── CARREGADORES EV (/ev-chargers/) ─────────────────────────────────────
  // Carregador de parede Smart Charger Tipo 2 (até 22 kW)
  '98554466': `${BASE}/ev-chargers/01-98554466.jpg`,
  '98556413': `${BASE}/ev-chargers/01-98554466.jpg`,

  // Carregador portátil Dual Charger Tipo 2 (até 7 kW)
  '98554192': `${BASE}/ev-chargers/02-98554192.jpg`,

  // Cabo de recarga portátil Tipo 1
  '98555308': `${BASE}/ev-chargers/03-98555308.jpg`,

  // ─── SEGURANÇA (/seguranca/) ──────────────────────────────────────────────
  // Cadeira infantil Britax Duo Plus (9–18 kg)
  '52097603': `${BASE}/seguranca/01-52097603.jpg`,

  // Cadeira infantil Britax Bebê Conforto (até 13 kg)
  '52097604': `${BASE}/seguranca/02-52097604.jpg`,

  // Base da cadeira infantil Britax Bebê Conforto (até 13 kg)
  '52097605': `${BASE}/seguranca/03-52097605.jpg`,
};

/**
 * Retorna a URL da imagem para um dado partNumber.
 * Retorna undefined se não houver mapeamento.
 */
export function getProductImage(partNumber: string): string | undefined {
  return chevroletImageMap[partNumber];
}

/**
 * URLs de imagens hero/banner de cada categoria (para usar em HeroBanner / CategoryFilter)
 */
export const categoryImages = {
  hero:               `${BASE}/accessories/masterhead-acessorios-desk.jpg`,
  seriesEspeciais:    `${BASE}/accessories/series-especiais.jpg`,
  aparencia:          `${BASE}/appearance/masterhead-aparencia-desktop.jpg`,
  conforto:           `${BASE}/accessories/conforto.jpg`,
  gerenciamentoCarga: `${BASE}/accessories/gerenciamento-de-carga.jpg`,
  carregadoresEV:     `${BASE}/accessories/carregadores-ev.jpg`,
  seguranca:          `${BASE}/accessories/masterhead-seguranca-desktop.jpg`,
};
