# Batisfera // Abyssal

Jogo idle de pesca abissal, contemplativo, em um único arquivo HTML. Você desce numa batisfera, escaneia o fundo do oceano e cataloga criaturas que ninguém nunca viu. O jogo continua trabalhando com a aba fechada.

- Funciona no navegador, no computador e no celular, sem instalar nada.
- Salva no próprio aparelho e, se você quiser, sincroniza o progresso entre aparelhos pela conta (Supabase).
- Pode ser instalado como aplicativo (PWA) e funciona offline depois da primeira visita.

## Como jogar

1. A **Sonda & Captura** pesca sozinha. Cada captura rende créditos e registra uma criatura no bestiário.
2. Gaste créditos em **Engenharia** (linha, casco, isca, sonar) para descer mais fundo e pescar mais rápido.
3. Cada nova zona tem peixes, tamanhos e comportamento próprios. Ao catalogar 1% e 5% de uma zona, ela dá bônus permanentes.
4. **Nova Expedição** reinicia a descida em troca de **Dados Abissais**, que dão bônus permanentes e compram **Doutrinas da Sonda**.
5. Os **Protocolos** são desafios opcionais (por exemplo, o Sonar Silenciado) com recompensas especiais.
6. **Contratos** diários, **sinais raros** (toque para capturar uma criatura Rara ou melhor) e **conquistas** dão objetivos extras.
7. Ao voltar de uma ausência longa, o **relatório** mostra o que foi coletado e as três melhores capturas.

### Zonas

Epipelágica, Mesopelágica, Batipelágica, Planície Abissal, Fossa Hadal Superior, Fenda Tectônica, Manto Suboceânico, Câmara Hidrotermal, Núcleo Barométrico e Singularidade Abissal (de 200 m a 50.000 m).

### Oceano procedural

Cada jogo novo sorteia um oceano. Nele, cada zona tem:

- **16 a 40 espécies**, com nomes de animais marinhos coerentes com o ambiente (por exemplo *Sardinha-de-Prata Amarelada dos Costões*);
- adjetivos e complementos próprios, combinados com 4 mutações, somando **25.600 variantes por zona**;
- o total é sempre de **250 espécies** e **256.000 variantes** em todo o oceano.

Cada animal tem silhueta própria: a sardinha parece sardinha, o peixe-leão tem as barbatanas em leque, o tubarão-martelo tem a cabeça em T, e assim por diante.

### Zerar o jogo

O jogo é considerado **zerado quando todas as 256.000 variantes são catalogadas**. Um contador de tempo, no topo da tela e em **Sistema**, mostra quanto tempo o jogo atual levou. O contador corre também com o jogo fechado e para na última captura. O histórico de tempos dos jogos zerados é mantido.

Para recomeçar do zero, use **ZERAR TUDO E RECOMEÇAR**, em **Sistema**. É preciso digitar `ZERAR` para confirmar. Isso apaga o progresso local e o da nuvem, e sorteia um oceano novo. Só o histórico de tempos é mantido.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O jogo inteiro (HTML, CSS e JavaScript) |
| `sw.js` | Service worker: funcionamento offline |
| `manifest.webmanifest` | Dados da instalação como aplicativo |
| `icon-192.png`, `icon-512.png` | Ícones do aplicativo |
| `supabase_politicas.sql` | Consultas para conferir as regras de acesso do Supabase |

Publique **todos os arquivos juntos, na mesma pasta**, em um endereço `https`. Só o `index.html` já roda, mas o modo offline e a instalação dependem dos outros.

## Executar

Para testar no computador, sirva a pasta por HTTP (o service worker não funciona abrindo o arquivo direto):

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

Para publicar, o GitHub Pages serve (Settings → Pages → branch `main`, pasta raiz).

## Salvamento e sincronização

- **Local:** o progresso é salvo a cada poucos segundos no `localStorage` e no IndexedDB. Se um deles falhar, o outro mantém o jogo.
- **Nuvem (opcional):** entre com e-mail e senha em **Sistema**. O progresso é enviado ao Supabase na tabela `batisfera_saves` (`user_id`, `save_data`, `updated_at`).
- **Sem sobrescrita silenciosa:** se os dois aparelhos têm progressos diferentes, o jogo pergunta qual manter e guarda uma cópia do que for descartado. As coleções (bestiário e conquistas) são unidas quando o save é o mesmo jogo.
- **Backups:** o jogo guarda cópias de segurança locais e permite restaurá-las. Também é possível exportar e importar o save em arquivo.
- **Atualização:** se atualizar o jogo, atualize **todos os aparelhos** ao mesmo tempo e exporte o save antes. Versões antigas não leem o formato novo.

### Configurar o seu próprio Supabase

1. Crie um projeto em [supabase.com](https://supabase.com) e ative o login por e-mail.
2. Crie a tabela:

   ```sql
   create table public.batisfera_saves (
     user_id uuid primary key references auth.users (id) on delete cascade,
     save_data jsonb not null,
     updated_at timestamptz not null default now()
   );
   ```

3. Ative o RLS e crie as políticas do bloco comentado de `supabase_politicas.sql`, para que cada conta acesse só o próprio save.
4. No `index.html`, troque `SUPABASE_URL` e `SUPABASE_ANON_KEY` pela URL e pela chave **publishable/anon** do seu projeto. Essa chave é pública por desenho; a proteção vem do RLS.

Sem essas constantes válidas, o jogo funciona normalmente, só que sem nuvem.

> O `index.html` deste repositório aponta para o projeto Supabase do autor. Se você publicar uma cópia, use o seu.

## Detalhes técnicos

- Um único arquivo, sem build e sem dependências próprias. A única biblioteca externa é o `@supabase/supabase-js` v2, carregado por CDN.
- O tempo offline é calculado ao voltar, com limite e proteção contra relógio do aparelho adiantado ou atrasado.
- Os desenhos das criaturas são SVG gerados por código, sem imagens.
- O som é sintetizado com WebAudio e vem desligado por padrão.
- Interface responsiva, com botões de pelo menos 44 px, campos de 16 px (sem zoom no iOS) e menu fixo no rodapé do celular.

## Limitações conhecidas

- A sincronização foi testada com um Supabase simulado, não com um projeto real.
- Foi testado em Chromium (desktop e emulação de celular). Não foi testado em aparelhos físicos nem no Safari.
- Se o relógio do aparelho for adiantado e depois corrigido, a coleta offline só volta a contar quando a hora real alcançar a anterior.

## Licença

Defina a licença do seu repositório (por exemplo, MIT) antes de publicar.
