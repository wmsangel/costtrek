import Link from "next/link";
import type { GuideContent } from "@/content/guides";

const pt: Record<string, GuideContent> = {
  "cost-of-living-in-singapore": {
    title: "O verdadeiro custo de vida em Singapura (2026): um guia de orçamento para expatriados",
    excerpt:
      "Singapura está entre as cidades mais caras do mundo — mas o custo é desequilibrado. Eis o que de facto pesa no orçamento, o que continua genuinamente barato e de quanto precisam realmente uma pessoa sozinha, um casal e uma família.",
    // NOTE: rows 2–4 skipped — this translation does not name Tokyo, Kuala Lumpur, or "safest cities we rank".
    Body: ({ l }) => (
      <>
        <p>
          Singapura surge quase sempre no topo de todas as classificações de
          &quot;cidades mais caras&quot;, e os recém-chegados preparam-se para um
          orçamento brutal. A realidade é mais interessante: aqui o custo é{" "}
          <em>desequilibrado</em>, não uniformemente alto. Um par de categorias
          faz um verdadeiro estrago; tudo o resto é surpreendentemente comportável,
          e parte disso é de craveira mundial e barata. Perceba o que é o quê e
          Singapura torna-se um sítio muito habitável — até sensato — para ganhar
          e poupar.
        </p>

        <h2>Porque Singapura é cara — e porque isso é só metade da história</h2>
        <p>
          Duas coisas dominam um orçamento em Singapura: <strong>habitação</strong> e{" "}
          <strong>automóveis</strong>. As rendas privadas são elevadas, e ter carro
          implica primeiro comprar um Certificate of Entitlement (COE) que pode
          custar mais do que o próprio veículo. Acrescente um prémio sobre os bens
          importados, o álcool e as refeições em restaurante, e é daí que vem a
          reputação de arrasar a carteira. O índice de custo de vida em destaque que
          verá no nosso{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>
            perfil da cidade de Singapura
          </Link>{" "}
          é determinado esmagadoramente por essas rubricas.
        </p>

        <h2>O que continua genuinamente barato</h2>
        <p>
          O reverso da medalha raramente entra nas classificações. Os transportes
          públicos são rápidos, limpos e baratos — o MRT e os autocarros cobrem a
          ilha, por isso a maioria dos residentes nunca precisa de carro. Os hawker
          centres servem uma refeição completa e boa por uns poucos dólares, o que
          mantém o custo da alimentação muito abaixo do que um centro financeiro
          mundial &quot;deveria&quot; custar. A saúde pública é excelente e
          subsidiada, e a cidade é extremamente segura. Se o seu estilo de vida
          assenta nisso — transportes, comida de hawker, serviços públicos —
          Singapura é uma pechincha disfarçada de extravagância.
        </p>

        <h2>Habitação: a única decisão que define todo o seu orçamento</h2>
        <p>
          Nada move o seu orçamento em Singapura como onde e como vive. Um condomínio
          privado nos distritos centrais é um universo de custo completamente
          diferente de um apartamento HDB (habitação pública) mais antigo nos
          subúrbios, que os estrangeiros podem arrendar e onde vive uma grande fatia
          da população. Arrendar um único quarto num apartamento partilhado é ainda
          mais barato. Decida primeiro o patamar de habitação; o resto do orçamento
          decorre dele. O nosso{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>perfil da cidade</Link>{" "}
          traz valores de renda atuais para o centro e para fora dele.
        </p>

        <h2>Precisa de carro? Quase de certeza que não</h2>
        <p>
          O sistema COE limita deliberadamente o número de carros, por isso o direito
          a ter um durante dez anos é leiloado — e, em anos apertados, só ele pode
          ultrapassar o preço do carro. Some o estacionamento, a gasolina e o seguro
          e ter carro privado é um verdadeiro luxo. A boa notícia é que não vai
          sentir a falta: entre o MRT, os autocarros e os serviços de boleia à
          chamada, a maioria dos expatriados aqui simplesmente não conduz. Dispensar
          o carro é a maior alavanca que um agregado recém-chegado tem sobre os seus
          custos em Singapura.
        </p>

        <h2>Um orçamento mensal realista por agregado</h2>
        <p>
          Como a habitação varia tanto, pense em intervalos e defina os seus próprios
          valores em vez de confiar num número único. Em traços largos:
        </p>
        <ul>
          <li>
            <strong>Uma pessoa sozinha</strong> a viver com modéstia — quarto ou
            pequeno apartamento, comida de hawker, sem carro — consegue manter os
            custos razoáveis para uma cidade de rendimentos elevados.
          </li>
          <li>
            <strong>Um casal</strong> que arrende um T1 no centro ou perto dele sobe
            sobretudo na renda; a despesa do dia a dia mal duplica.
          </li>
          <li>
            <strong>Uma família</strong> é onde Singapura faz jus à sua reputação:
            um condomínio maior mais as propinas de escola internacional (muitas
            vezes tanto como a renda, por criança) podem multiplicar o orçamento.
          </li>
        </ul>
        <p>
          Para pôr valores reais na sua própria situação, passe-a pela nossa{" "}
          <Link href={`/${l}/calculators/cost-of-living-budget-calculator`}>
            calculadora de orçamento do custo de vida
          </Link>{" "}
          — escolha Singapura, defina o seu agregado e estilo de vida, e ela reparte
          o mês em renda, alimentação, transportes e o resto.
        </p>

        <h2>O salário de que precisa — e como se compara com os EUA</h2>
        <p>
          &quot;Quanto preciso de ganhar em Singapura?&quot; responde-se melhor por
          equivalência: pegue num salário que compreende e escale-o pela diferença de
          custo. A comparação mais pesquisada é com os Estados Unidos, e está mais
          próxima do que as pessoas esperam assim que se tem em conta o que Singapura
          faz barato. Veja-a disposta em{" "}
          <Link href={`/${l}/compare-countries/singapore-vs-united-states`}>
            Singapura vs Estados Unidos
          </Link>
          , e leia o método no nosso guia sobre{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            o salário de que precisa para se mudar para o estrangeiro
          </Link>
          . O baixo imposto sobre o rendimento de Singapura — sem imposto sobre
          mais-valias, taxas máximas moderadas — faz com que o seu valor{" "}
          <em>bruto</em> e o seu <em>líquido</em> estejam muito mais próximos do que
          na Europa de impostos elevados, o que favorece ainda mais a comparação.
        </p>

        <h2>Como entrar: vistos de trabalho, em breve</h2>
        <p>
          A maioria dos profissionais estrangeiros chega com um Employment Pass
          associado a uma proposta de emprego acima de um limiar salarial, havendo
          outros vistos para funções de qualificação intermédia e para
          empreendedores. As regras e os limiares mudam com regularidade, por isso
          encare isto como orientação, não como aconselhamento — as linhas de imposto
          e de economia do país vivem na nossa{" "}
          <Link href={`/${l}/countries`}>visão geral dos países</Link>, e deve
          confirmar os critérios atuais dos vistos no portal oficial do governo.
        </p>

        <h2>Então, vale a pena Singapura?</h2>
        <p>
          Para quem ganha bem, para uma família que valoriza segurança, escolas e
          saúde, ou para quem quer uma base limpa e eficiente na Ásia, Singapura pode
          ser ao mesmo tempo confortável <em>e</em> um sítio forte para poupar —
          precisamente porque o imposto é baixo e os essenciais são baratos. É mais
          apertada para famílias comprometidas com o ensino internacional e um
          condomínio central, e para quem tem um estilo de vida dependente do carro.
          Decida com honestidade as questões da habitação e do carro e terá a sua
          resposta. Não tem a certeza de que Singapura seja sequer a escolha certa? A
          nossa{" "}
          <Link href={`/${l}/find-your-city`}>ferramenta encontre a sua cidade</Link>{" "}
          ordena as cidades por aquilo que lhe importa.
        </p>
        <p>
          Uma ressalva honesta: os valores por trás das comparações de custo de vida
          são estimativas que se movem com as rendas e as taxas de câmbio, e nada
          aqui é aconselhamento financeiro ou de imigração. Use isto para planear e
          depois confirme os dois ou três números que mais importam — renda, ensino
          e o seu visto — numa fonte local atualizada antes de se comprometer.
        </p>
      </>
    ),
  },
  "portugal-d7-d8-visa-guide": {
    title: "Vistos D7 e D8 de Portugal: regras de rendimento, documentos e se o custo de vida cabe no orçamento",
    excerpt:
      "Portugal tem dois vistos de residência para quem não trabalha para um empregador português: o D7 (rendimento passivo) e o D8 (trabalho remoto). Veja como diferem, como se calcula o rendimento mínimo, o que precisa apresentar e como verificar se Lisboa ou o Porto cabem no seu orçamento.",
    Body: ({ l }) => (
      <>
        <p>
          Portugal é uma das bases europeias mais pesquisadas por quem trabalha
          online ou vive de poupanças e reformas — e os dois vistos de residência
          relevantes são fáceis de confundir. Este guia explica a diferença, como o
          rendimento mínimo realmente funciona (sem um número que estará
          desatualizado na próxima primavera), o que será preciso apresentar e como
          testar se o custo de vida cabe no seu rendimento. É informação geral, não
          aconselhamento jurídico.
        </p>

        <h2>D7 ou D8: qual é o seu?</h2>
        <ul>
          <li>
            <strong>D7 — rendimento passivo.</strong> Para quem tem dinheiro que
            vem de outra fonte que não um emprego em Portugal: uma reforma,
            rendas, dividendos ou outros rendimentos de investimentos. Não é
            preciso um empregador português. Popular entre reformados e pessoas que
            se reformam mais cedo.
          </li>
          <li>
            <strong>D8 — trabalho remoto (o visto de &quot;nómada digital&quot;).</strong>{" "}
            Para quem trabalha remotamente para empregadores ou clientes fora de
            Portugal, como empregado ou freelancer. Baseia-se na prova de um
            salário estável ou de contratos assinados.
          </li>
        </ul>
        <p>
          Ambos levam a uma <strong>autorização de residência</strong> — a primeira
          costuma ser válida por cerca de dois anos e pode ser renovada — e não a
          uma visita curta. Se só quer passar algumas semanas ou meses em Portugal
          como visitante, não precisa de nenhum dos dois; veja o nosso guia sobre a{" "}
          <Link href={`/${l}/guides/schengen-90-180-rule-explained`}>
            regra Schengen 90/180
          </Link>
          .
        </p>

        <h2>Como funciona o rendimento mínimo</h2>
        <p>
          Nenhum dos vistos está ligado a um valor fixo em euros gravado em pedra.
          Ambos são indexados ao <strong>salário mínimo nacional</strong> de
          Portugal, que o governo atualiza todos os anos — e é exatamente por isso
          que os números diferem entre artigos escritos em anos diferentes.
        </p>
        <ul>
          <li>
            <strong>D7:</strong> aproximadamente um salário mínimo por mês para o
            requerente principal, com um valor adicional por cada familiar que o
            acompanhe.
          </li>
          <li>
            <strong>D8:</strong> quatro vezes o salário mínimo por mês, comprovado
            nos meses mais recentes (os consulados costumam pedir cerca de três).
          </li>
        </ul>
        <p>
          Com o salário mínimo em €920 por mês em 2026, essa fórmula resulta em
          cerca de €920 para o D7 e cerca de €3,680 para o D8. Encare isto como um{" "}
          <em>exemplo da fórmula</em>, não como um número para planear: confirme o
          salário mínimo atual e a versão das regras usada pelo consulado a que vai
          recorrer, porque os consulados diferem nas expectativas de poupanças e no
          número de meses de rendimento que é preciso comprovar.
        </p>

        <h2>O que normalmente vai precisar</h2>
        <ul>
          <li>Um passaporte válido e o formulário de pedido de visto.</li>
          <li>
            Prova de rendimento — extratos de reforma, contratos de arrendamento,
            uma carta do empregador ou contratos com clientes, além de extratos
            bancários recentes.
          </li>
          <li>Um número fiscal português (NIF) e uma conta bancária portuguesa.</li>
          <li>Prova de alojamento — um contrato de arrendamento ou semelhante.</li>
          <li>Um seguro de saúde válido em Portugal.</li>
          <li>Um certificado de registo criminal do seu país de origem.</li>
          <li>Uma reserva de poupanças (os consulados costumam pedir para a ver).</li>
        </ul>
        <p>
          Os documentos estrangeiros muitas vezes precisam de <strong>apostila</strong>{" "}
          e de uma tradução certificada. São os que demoram mais, por isso comece
          por eles.
        </p>

        <h2>O processo em três passos</h2>
        <ul>
          <li>
            <strong>1. Peça o visto</strong> no consulado português (ou no seu
            centro de vistos) do seu país de residência. Ele dá-lhe uma janela de
            alguns meses para entrar em Portugal.
          </li>
          <li>
            <strong>2. Entre em Portugal e marque o seu agendamento para a
            autorização de residência</strong> na AIMA, a agência de imigração.
          </li>
          <li>
            <strong>3. Renove</strong> quando a primeira autorização terminar.
            Opções de mais longo prazo, como a residência permanente, vêm depois e
            têm as suas próprias condições.
          </li>
        </ul>

        <h2>Impostos: não parta do princípio de que o antigo regime continua</h2>
        <p>
          O conhecido regime fiscal do &quot;Residente Não Habitual&quot; de Portugal
          foi encerrado a novos candidatos e substituído por um regime mais
          restrito, para profissões específicas. Como regra geral, passar mais de 183
          dias num ano torna-o residente fiscal português, tributado sobre o
          rendimento mundial. Fale com um consultor fiscal antes de se mudar. Pode ver
          as taxas nacionais que acompanhamos na{" "}
          <Link href={`/${l}/country/portugal`}>página do país Portugal</Link>.
        </p>

        <h2>O custo de vida cabe no orçamento?</h2>
        <p>
          O rendimento mínimo do visto diz-lhe o que Portugal aceita, não o de que
          precisa. A renda é a maior variação: a nossa estimativa para um T1 é de
          cerca de $1,300 por mês em{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisboa</Link> e cerca de
          $1,050 no{" "}
          <Link href={`/${l}/cost-of-living/porto-pt`}>Porto</Link> (são estimativas
          para um apartamento no centro, não orçamentos). Insira o seu próprio
          rendimento na comparação{" "}
          <Link href={`/${l}/compare/lisbon-pt-vs-porto-pt`}>Lisboa vs Porto</Link>{" "}
          para ver o salário de que precisaria para manter o seu estilo de vida, e
          leia{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            quanto salário precisa para se mudar para o estrangeiro
          </Link>{" "}
          para conhecer o método.
        </p>

        <h2>Consulte as fontes oficiais</h2>
        <p>
          Os requisitos e as taxas mudam, e as consequências de um pedido recusado
          são reais. Confirme as regras atuais junto da{" "}
          <a href="https://aima.gov.pt" target="_blank" rel="nofollow noopener">
            AIMA
          </a>{" "}
          e do consulado português que atende o seu país antes de pagar traduções ou
          reservar voos. Revisado pela última vez em dezembro de 2026.
        </p>
        <p>
          Está a comparar outros países? Veja{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            vistos de nómada digital explicados
          </Link>{" "}
          e{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            como funciona a entrada sem visto
          </Link>
          .
        </p>
      </>
    ),
  },
  "schengen-90-180-rule-explained": {
    title: "A regra Schengen 90/180: quantos dias pode ficar e como contá-los",
    excerpt:
      "Estar isento de visto na Europa não significa tempo ilimitado. Veja como funciona a regra dos 90 dias em 180, um exemplo prático de contagem dos dias, o que muda com o novo sistema de entrada/saída e o que acontece se exceder o prazo.",
    Body: ({ l }) => (
      <>
        <p>
          &quot;Posso ficar 90 dias na Europa&quot; é verdade para milhões de
          viajantes e, ainda assim, apanha milhares de pessoas todos os anos — porque
          a regra não é de 90 dias por viagem, por país ou por semestre civil. Este
          guia mostra exatamente como funciona a contagem, com um exemplo que pode
          copiar. É informação geral, não aconselhamento jurídico.
        </p>

        <h2>A regra numa frase</h2>
        <p>
          Se não precisa de visto para uma estadia de curta duração, pode passar até{" "}
          <strong>90 dias em qualquer período móvel de 180 dias</strong> no Espaço
          Schengen. O espaço conta como um só: os dias em França, Itália e Grécia
          entram todos no mesmo total, e passar para o país seguinte não repõe nada
          a zero.
        </p>
        <p>
          Em 2026, o Espaço Schengen tem 29 países — a maioria dos Estados da UE mais
          a Islândia, o Liechtenstein, a Noruega e a Suíça. A Irlanda e Chipre estão
          na UE mas <em>não</em> em Schengen, e o Reino Unido não está em nenhum dos
          dois.
        </p>

        <h2>É uma janela móvel, não um calendário</h2>
        <p>
          Em qualquer dia, olhe para trás 180 dias (incluindo esse dia) e conte os
          dias que passou dentro do espaço. Se o total for superior a 90, está a
          exceder o prazo. Os dias de entrada e de saída contam ambos como dias
          inteiros.
        </p>
        <p>
          <strong>Exemplo prático.</strong> Entra a 1 de março e sai a 29 de abril:
          60 dias usados. Volta a 15 de junho. Olhando para trás 180 dias a partir
          dessa data, esses 60 dias ainda estão dentro da janela, por isso restam-lhe
          30 dias — tem de sair até 14 de julho. A 14 de julho a janela contém 60 +
          30 = 90 dias, exatamente o limite. Os seus dias de março e abril só começam
          a sair da janela cerca de seis meses depois de os ter passado.
        </p>

        <h2>A quem se aplica</h2>
        <ul>
          <li>
            <strong>Viajantes isentos de visto</strong> — por exemplo, cidadãos dos
            EUA, do Reino Unido, do Canadá e da Austrália, e de muitos outros países
            — podem ficar até 90/180 sem visto.
          </li>
          <li>
            <strong>Pessoas com um visto Schengen de curta duração</strong> estão
            sujeitas ao mesmo máximo de 90/180.
          </li>
          <li>
            <strong>Não abrange autorizações de longa duração.</strong> Um visto de
            residência nacional — como o{" "}
            <Link href={`/${l}/guides/portugal-d7-d8-visa-guide`}>D7 ou D8</Link> de
            Portugal — permite-lhe viver nesse país; é um caminho diferente de uma
            visita.
          </li>
        </ul>

        <h2>Novos sistemas de fronteira: o que muda e o que não muda</h2>
        <p>
          O{" "}
          <a
            href="https://travel-europe.europa.eu/en/ees"
            target="_blank"
            rel="nofollow noopener"
          >
            Sistema de Entrada/Saída (EES)
          </a>{" "}
          da UE substitui os carimbos no passaporte por um registo digital e
          acompanha os seus dias automaticamente, e a autorização de viagem online{" "}
          <a
            href="https://travel-europe.europa.eu/en/etias"
            target="_blank"
            rel="nofollow noopener"
          >
            ETIAS
          </a>{" "}
          para visitantes isentos de visto está prevista. Ambos mudam a papelada, não
          a regra 90/180 — e como a fronteira passa a registar as datas exatas, um
          excesso de permanência acidental é mais fácil de detetar. As datas de início
          já foram adiadas antes, por isso consulte o site oficial de viagens da UE
          pouco antes de partir.
        </p>

        <h2>O que acontece se exceder o prazo</h2>
        <p>
          Dependendo do país e da duração do excesso: uma multa, a expulsão, uma
          proibição de entrada que pode durar anos e uma marca que dificulta futuros
          pedidos de visto. Sair alguns dias mais cedo sai muito mais barato.
        </p>

        <h2>Dicas de planeamento</h2>
        <ul>
          <li>
            Mantenha um registo simples das datas de entrada e saída e use a{" "}
            <a
              href="https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-visa-calculator_en"
              target="_blank"
              rel="nofollow noopener"
            >
              calculadora de estadias curtas
            </a>{" "}
            da própria UE para verificar um plano antes de reservar.
          </li>
          <li>
            O tempo passado fora de Schengen — o Reino Unido, a Irlanda, Chipre e
            grande parte dos Balcãs, por exemplo — não conta para os 90, embora cada
            um desses países tenha o seu próprio limite.
          </li>
          <li>
            Quer mais de 90 dias? Considere um visto de residência ou de{" "}
            <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
              nómada digital
            </Link>{" "}
            em vez de esticar uma estadia turística.
          </li>
        </ul>
        <p>
          Para os outros tipos de entrada — visto à chegada, e-visto e visto
          completo — veja{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            como funciona a entrada sem visto
          </Link>
          . Revisado pela última vez em dezembro de 2026.
        </p>
      </>
    ),
  },
  "digital-nomad-visa-guide": {
    title: "Vistos de nómada digital: como funcionam e como escolher uma base",
    excerpt:
      "Um visto de trabalho remoto permite-lhe viver legalmente num sítio enquanto ganha o seu rendimento no estrangeiro. Eis o que é de facto um visto de nómada digital, o que verificar antes de se candidatar e como escolher uma cidade que possa pagar.",
    // NOTE: rows 10–12 skipped — this translation has no phrase for "best cities for digital nomads", "cost-of-living budget calculator", or "which nomad visas you can qualify for" in this guide.
    Body: ({ l }) => (
      <>
        <p>
          &quot;Visto de nómada digital&quot; é um dos termos de relocalização mais
          pesquisados — e um dos mais mal compreendidos. Não é um truque nem um
          carimbo de turista. É uma autorização de residência específica que lhe
          permite viver legalmente num país enquanto obtém o seu rendimento de
          empregadores ou clientes <em>fora</em> desse país. Eis a versão honesta e
          prática.
        </p>

        <h2>O que é de facto um visto de nómada digital</h2>
        <p>
          Um visto de turista permite-lhe visitar; normalmente proíbe trabalhar e
          limita-o a alguns meses. Um visto de nómada digital (por vezes chamado
          visto de trabalho remoto ou de &quot;trabalhador independente&quot;) foi
          feito para pessoas cujo emprego viaja com elas: demonstra que o seu
          rendimento vem do estrangeiro e, em troca, obtém o direito de permanecer —
          normalmente <strong>de 6 meses a 2 anos</strong>, muitas vezes renovável.
          Dezenas de países oferecem já um, desde Portugal, Espanha e Estónia até aos
          Emirados Árabes Unidos, à Tailândia e a várias nações das Caraíbas.
        </p>

        <h2>O que verificar antes de se candidatar</h2>
        <p>
          O marketing é sempre sobre praias; a decisão é sempre sobre as letras
          miudinhas. Cinco coisas determinam se um visto de nómada é o certo para si:
        </p>
        <ul>
          <li>
            <strong>Requisito de rendimento.</strong> Quase todos os programas fixam
            um rendimento mensal mínimo — normalmente entre cerca de €2,500–€4,000,
            comprovado com recibos de vencimento ou extratos bancários recentes. Os
            países mais caros impõem fasquias mais altas. Se esses extratos forem PDFs ou fotos,{" "}
            <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
              uma ferramenta como o OCRSnip transforma-os numa folha de cálculo organizada
            </a>{" "}
            para a candidatura.
          </li>
          <li>
            <strong>Impostos.</strong> É a parte em que as pessoas se enganam. Um
            visto é imigração, não legislação fiscal. Ficar para além de ~183 dias
            faz de si, muitas vezes, um <em>residente fiscal</em>, mesmo sobre
            rendimentos estrangeiros — embora alguns países ofereçam taxas fixas
            especiais ou isenções aos recém-chegados. Faça as contas ao imposto antes
            de se apaixonar pelo lugar.
          </li>
          <li>
            <strong>Duração e renovação.</strong> Um visto de 1 ano que não pode
            renovar é um plano de vida muito diferente de um de 2 anos que conduz à
            residência permanente. Verifique o percurso, e não apenas a entrada.
          </li>
          <li>
            <strong>Família.</strong> Se o cônjuge e os filhos podem juntar-se — e se
            podem trabalhar ou estudar — varia muito e altera as contas.
          </li>
          <li>
            <strong>Seguro de saúde.</strong> Quase todos exigem cobertura de saúde
            internacional privada para toda a estadia; orce-a desde o primeiro dia.
          </li>
        </ul>

        <h2>Depois, escolha uma cidade que possa realmente pagar</h2>
        <p>
          Cumprir a fasquia do rendimento é apenas metade da questão — a outra metade
          é o que esse rendimento <em>compra</em> quando lá chega. Os mesmos
          €3,000/mês são uma vida confortável em{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisboa</Link> ou{" "}
          <Link href={`/${l}/cost-of-living/tallinn-ee`}>Taline</Link> e uma vida
          apertada em <Link href={`/${l}/cost-of-living/singapore-sg`}>Singapura</Link>{" "}
          ou <Link href={`/${l}/cost-of-living/zurich-ch`}>Zurique</Link>. É exatamente
          para essa diferença que serve este
          site: consulte as{" "}
          <Link href={`/${l}/best/cheapest`}>cidades mais baratas para viver</Link>,
          percorra o perfil fiscal e de custos de um país na{" "}
          <Link href={`/${l}/countries`}>visão geral dos países</Link> e depois{" "}
          <Link href={`/${l}`}>compare duas cidades lado a lado</Link> para ver o
          salário que cada uma exige de facto.
        </p>

        <h2>Uma forma simples de fazer a pré-seleção</h2>
        <p>
          Trabalhe por esta ordem: (1) liste os países cujo visto de nómada consegue
          efetivamente obter em termos de rendimento; (2) elimine aqueles cujo
          tratamento fiscal dos rendimentos estrangeiros seja um impedimento; (3) do
          que sobrar, ordene as cidades por custo de vida face ao seu rendimento; (4)
          confirme os dois ou três custos que mais lhe importam — renda, seguro de
          saúde e impostos — face a uma fonte local atualizada. O visto abre-lhe a
          porta; o custo de vida decide se ficaria.
        </p>

        <p>
          Uma ressalva honesta: as regras dos vistos e os limiares de rendimento
          mudam com frequência, e nada aqui é aconselhamento jurídico ou de
          imigração. Use isto para fazer a pré-seleção e, depois, confirme cada
          requisito no portal oficial do governo do país de destino antes de se
          comprometer.
        </p>
      </>
    ),
  },
  "cost-of-living-index-explained": {
    title: "O que significa realmente um índice de custo de vida de 100",
    excerpt:
      "Todos os sites de comparação usam um número de «índice». Eis o que ele mede na verdade, porque é que a média dos EUA serve de base e como o interpretar sem se deixar enganar.",
    Body: ({ l }) => (
      <>
        <p>
          Se já visitou algum site de relocalização, viu uma cidade descrita com
          um único número — um índice de 62, ou 154, ou 100. Parece preciso, mas
          a maioria das pessoas não faz ideia do que está a contar. Eis a versão
          honesta.
        </p>
        <h2>A base é uma escolha, não uma lei da natureza</h2>
        <p>
          Um índice de custo de vida precisa de um ponto de referência. Na
          CostTrek, e na maioria das ferramentas em inglês, essa referência é{" "}
          <strong>a cidade norte-americana média, fixada em 100</strong>. Assim,
          uma cidade em 60 é cerca de 40% mais barata do que uma cidade americana
          típica; uma cidade em 150 é cerca de 50% mais cara. A base poderia
          igualmente ser Londres ou a média mundial — os números mudariam, mas a{" "}
          <em>ordenação</em> entre cidades manter-se-ia igual.
        </p>
        <h2>O que entra no número</h2>
        <p>
          Um bom índice combina vários cabazes de despesa, e não apenas a renda:
          habitação, alimentação e mercearia, transportes, serviços, saúde e bens
          e serviços do dia a dia. A habitação costuma ter o maior peso, porque é
          o custo maior e mais variável. É por isso que uma cidade pode parecer
          &quot;barata&quot; no conjunto, ao mesmo tempo que uma categoria
          específica — digamos, transportes ou saúde — é na verdade cara.
        </p>
        <h2>Leia a repartição, não só o título</h2>
        <p>
          O índice único é um ponto de partida, nunca a resposta. Duas cidades
          com o mesmo número global podem dar sensações completamente diferentes:
          uma com renda barata e comida cara, outra ao contrário. Abra sempre a
          repartição por categorias e pondere-a face à forma como <em>você</em>{" "}
          gasta. Um subúrbio dependente do carro e um centro bem servido de
          transportes vão pesar no seu orçamento em sítios muito diferentes.
        </p>
        <h2>Os índices são estimativas — trate-os como tal</h2>
        <p>
          Os preços mudam constantemente, as moedas oscilam e nenhum conjunto de
          dados está perfeitamente atualizado para todas as cidades. Use o índice
          para pré-selecionar e comparar e, depois, verifique os dois ou três
          custos que mais lhe importam — normalmente a renda e os impostos — numa
          fonte local e atualizada antes de se comprometer.
        </p>
        <p>
          Pronto para o ver em ação?{" "}
          <Link href={`/${l}`}>Compare quaisquer duas cidades</Link> ou explore as{" "}
          <Link href={`/${l}/best/cheapest`}>cidades mais baratas do nosso índice</Link>.
        </p>
      </>
    ),
  },
  "how-to-compare-cities-before-moving": {
    title: "Como comparar duas cidades antes de se mudar (uma lista prática)",
    excerpt:
      "A renda é o destaque, mas raramente é o que decide uma mudança. Uma forma passo a passo de comparar duas cidades que vai além do preço de tabela.",
    Body: ({ l }) => (
      <>
        <p>
          Escolher entre duas cidades costuma começar na renda e acabar no
          arrependimento, porque a renda é apenas uma linha de um orçamento muito
          mais longo. Eis uma sequência que apanha aquilo que as pessoas esquecem.
        </p>
        <h2>1. Comece pelo salário líquido, não pelo salário bruto</h2>
        <p>
          Um salário mais alto num país de impostos elevados pode deixá-lo com
          menos do que um salário modesto num sítio enxuto. Compare a{" "}
          <strong>taxa máxima de imposto sobre o rendimento</strong> e as
          contribuições sociais de cada país e depois pense em termos do que
          efetivamente cai na sua conta. As nossas{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link> listam os
          valores de imposto de referência lado a lado.
        </p>
        <h2>2. Ancore-se na renda real, no bairro que escolheria</h2>
        <p>
          A renda média da cidade esconde enormes variações. Veja um T1 no{" "}
          <em>centro</em> face a <em>fora</em> do centro e seja honesto quanto ao
          sítio onde de facto viveria. Um trajeto 20 minutos mais longo pode
          reduzir a renda num terço.
        </p>
        <h2>3. Converta o seu estilo de vida, não só a renda</h2>
        <p>
          Some os custos que refletem a sua rotina: comer fora, passe de
          transportes, ginásio, serviços, internet. Quem cozinha em casa e anda
          de bicicleta vive uma cidade de forma completamente diferente de quem
          come fora e conduz. Use a ferramenta de equivalência salarial em
          qualquer{" "}
          <Link href={`/${l}`}>página de comparação</Link> para traduzir o seu
          rendimento atual naquilo de que precisaria para viver da mesma forma
          noutro sítio.
        </p>
        <h2>4. Pondere os fatores não monetários</h2>
        <p>
          Segurança, saúde, qualidade do ar, clima, velocidade da internet,
          língua e acesso a vistos não aparecem num valor de renda, mas moldam o
          dia a dia — e alguns são impeditivos. Uma cidade 30% mais barata mas que
          exige um visto que não consegue obter não é, na verdade, uma opção.
        </p>
        <h2>5. Confirme com locais</h2>
        <p>
          Os dados estreitam o campo; as pessoas confirmam-no. Assim que tiver uma
          lista curta de duas ou três, encontre um fórum ou um amigo no terreno e
          faça as perguntas incómodas — cauções, taxas escondidas, o quão difícil
          é mesmo encontrar apartamento.
        </p>
        <p>
          Um bom sítio para começar:{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisboa</Link>,{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlim</Link> ou{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Banguecoque</Link> —
          depois compare a sua favorita com a sua terra.
        </p>
      </>
    ),
  },
  "salary-you-need-to-move-abroad": {
    title: "De quanto salário precisa realmente para se mudar para o estrangeiro?",
    excerpt:
      "A resposta honesta é «depende de onde» — mas há uma forma simples de transformar o seu rendimento atual num objetivo para qualquer lugar do mundo.",
    Body: ({ l }) => (
      <>
        <p>
          &quot;Quanto preciso de ganhar lá?&quot; é a pergunta por trás de toda a
          relocalização. A boa notícia: pode respondê-la num único cálculo,
          partindo de um salário que já compreende — o seu atual.
        </p>
        <h2>O método da equivalência</h2>
        <p>
          Para manter o mesmo nível de vida, multiplique o seu salário atual pela
          razão entre os dois índices de custo. Se a sua cidade tem um índice de
          100 e a nova cidade está em 70, precisa de cerca de{" "}
          <strong>70% do seu salário atual</strong> para viver da mesma forma. Se
          a nova cidade está em 150, precisa de cerca de mais 50%. Cada{" "}
          <Link href={`/${l}`}>página de comparação</Link> faz isto por si —
          introduza o seu salário e leia o equivalente.
        </p>
        <h2>Depois, ajuste para o imposto</h2>
        <p>
          A equivalência funciona sobre a <em>despesa</em>, mas você é pago em{" "}
          <em>bruto</em>. Um país com uma taxa máxima de 45% e encargos sociais
          pesados precisará de um número bruto maior para atingir o mesmo líquido
          do que um país com taxa fixa de 10%. Verifique as linhas de imposto de
          ambas as cidades antes de traduzir o valor numa proposta de emprego.
        </p>
        <h2>Não se esqueça dos custos pontuais</h2>
        <p>
          Mudar-se não é só orçamento mensal. Orçamente voos, uma caução (muitas
          vezes 1 a 3 meses de renda), taxas de visto, envio ou substituição de
          mobília e uma margem para as semanas antes de o seu rendimento começar.
          Uma regra prática: ter três a seis meses das despesas da nova cidade
          poupados antes de partir. Para transformar essa meta num valor mensal, uma{" "}
          <a href="https://calclumen.com/" target="_blank" rel="nofollow noopener">
            calculadora de meta de poupança
          </a>{" "}
          trabalha a partir da data em que quer partir.
        </p>
        <h2>Onde o seu dinheiro rende mais</h2>
        <p>
          Se o objetivo é maximizar o poder de compra, olhe para cidades onde o
          mesmo dólar simplesmente compra mais — muitas ficam no Sudeste Asiático,
          na América Latina e na Europa Central. A nossa{" "}
          <Link href={`/${l}/best/cheapest`}>lista de cidades mais baratas</Link> e
          as{" "}
          <Link href={`/${l}/best/nomad`}>melhores cidades para nómadas digitais</Link>{" "}
          são uma forma rápida de as identificar.
        </p>
      </>
    ),
  },
  "cheapest-places-to-live-and-the-catch": {
    title: "Os lugares mais baratos para viver no mundo — e a armadilha",
    excerpt:
      "As rendas mínimas são reais, mas «barato» vem sempre com contrapartidas. O que procurar para além da etiqueta de preço quando um baixo custo de vida o tenta.",
    Body: ({ l }) => (
      <>
        <p>
          É genuinamente possível viver bem com uma fração de um orçamento
          ocidental. Mas as cidades mais baratas de qualquer índice partilham
          alguns padrões que vale a pena compreender antes de comprar um bilhete
          só de ida.
        </p>
        <h2>Porque são baratas</h2>
        <p>
          Um baixo custo de vida reflete normalmente salários locais mais baixos e
          uma moeda mais fraca, não uma refeição grátis. Isso é ótimo se o seu
          rendimento vem do estrangeiro — um emprego remoto ou poupanças — e muito
          menos ótimo se pensa ganhar localmente. A arbitragem só funciona num
          sentido.
        </p>
        <h2>As contrapartidas a verificar</h2>
        <ul>
          <li>
            <strong>Saúde</strong> — os sistemas públicos podem ser frágeis;
            orçamente seguro privado.
          </li>
          <li>
            <strong>Qualidade do ar &amp; infraestruturas</strong> — algumas
            megacidades de baixo custo têm poluição grave ou serviços pouco
            fiáveis.
          </li>
          <li>
            <strong>Vistos</strong> — uma cidade barata onde só pode ficar 30 dias
            não é um lar. Verifique as opções de residência e de nómada digital.
          </li>
          <li>
            <strong>Banca &amp; logística</strong> — transferir dinheiro, arranjar
            um SIM ou assinar um contrato de arrendamento pode ser mais difícil do
            que na sua terra.
          </li>
        </ul>
        <h2>Como usar bem uma lista de «mais baratas»</h2>
        <p>
          Trate-a como um gerador de pré-seleção, não como um veredicto. Pegue nas
          primeiras da nossa{" "}
          <Link href={`/${l}/best/cheapest`}>classificação de cidades mais baratas</Link>{" "}
          e depois abra a página de cada cidade e leia as secções de qualidade de
          vida e de vistos. Um sítio como{" "}
          <Link href={`/${l}/cost-of-living/bishkek-kg`}>Bishkek</Link> é
          espantosamente acessível, com um imposto fixo de 10% — mas vai querer
          pesar os invernos, a saúde e a conectividade face à poupança.
        </p>
        <p>
          A resposta certa é a cidade mais barata que continua a cumprir <em>as
          suas</em>{" "}
          exigências inegociáveis — não o número mais baixo da lista.
        </p>
      </>
    ),
  },
  "taxes-when-you-relocate": {
    title: "Impostos quando se muda: IRS, IVA e o que fica no seu bolso",
    excerpt:
      "Duas cidades podem ter rendas idênticas e salários líquidos radicalmente diferentes. Um percurso em linguagem simples pelos impostos que decidem quanto fica mesmo consigo.",
    Body: ({ l }) => (
      <>
        <p>
          O custo de vida diz-lhe quanto custam as coisas; os impostos dizem-lhe
          quanto tem, à partida, para gastar. Ignore-os e uma cidade
          &quot;mais barata&quot; pode discretamente deixá-lo mais pobre.
        </p>
        <h2>Imposto sobre o rendimento: a taxa máxima é só metade da história</h2>
        <p>
          Os países anunciam uma taxa marginal máxima — 10% no Quirguistão, 45% na
          Alemanha, 0% nos EAU. Mas a maioria dos sistemas é progressiva, pelo que
          só paga a taxa máxima sobre o rendimento acima de um limiar, e muitos
          acrescentam{" "}
          <strong>contribuições para a segurança social</strong> por cima que
          podem rivalizar com o imposto de referência. Compare tanto a linha do
          imposto sobre o rendimento como a linha social nas nossas{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link>.
        </p>
        <h2>IVA / imposto sobre vendas: os 5–25% invisíveis</h2>
        <p>
          Os impostos sobre o consumo estão incorporados nos preços, por isso são
          fáceis de esquecer — mas vão de cerca de 5% a mais de 25%. Um país com
          imposto sobre o rendimento baixo mas um IVA de mais de 20% recupera uma
          parte disso na caixa. Importa sobretudo a quem gasta uma grande fatia do
          rendimento localmente.
        </p>
        <h2>Residência e a regra dos 183 dias</h2>
        <p>
          A maioria dos países considera-o residente fiscal assim que passa lá
          cerca de{" "}
          <strong>183 dias</strong> por ano — momento em que o seu rendimento
          mundial pode passar a ser tributável localmente. Se divide o tempo entre
          países, este é o número mais importante a compreender, e aquele que mais
          vale aconselhamento profissional.
        </p>
        <h2>Regimes especiais para recém-chegados</h2>
        <p>
          Vários países cortejam migrantes qualificados e trabalhadores remotos
          com esquemas de imposto reduzido — Portugal, Itália e outros já
          aplicaram versões destes. Podem alterar drasticamente as contas, mas têm
          condições e prazos de validade. Verifique as regras atuais antes de
          contar com eles.
        </p>
        <h2>A conclusão</h2>
        <p>
          Antes de comparar rendas, compare o <em>líquido</em>. Ponha dois países
          frente a frente — por exemplo{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            Portugal vs Alemanha
          </Link>{" "}
          — e olhe em conjunto para o imposto sobre o rendimento, o IVA e o
          salário líquido médio. E, para qualquer coisa vinculativa, fale com um
          profissional de fiscalidade no país de destino; nada aqui é
          aconselhamento fiscal.
        </p>
      </>
    ),
  },
  "digital-nomad-visas-explained": {
    title: "Vistos para nómadas digitais explicados: quem se qualifica e como funcionam",
    excerpt:
      "Uma onda de países emite agora vistos feitos para trabalhadores remotos. Eis como diferem de um carimbo de turista, o rendimento que esperam e onde ficam aquém.",
    // NOTE: rows 13–16 skipped — this translation has no "Where to look right now" paragraph naming Portugal, Malaysia, Estonia or the UAE.
    Body: ({ l }) => (
      <>
        <p>
          Há uma década, trabalhar remotamente a partir do estrangeiro significava
          viver de carimbos de turista e esperar que ninguém fizesse perguntas.
          Agora dezenas de países emitem um{" "}
          <strong>visto para nómadas digitais</strong> feito de propósito. São uma
          verdadeira evolução — mas são mais restritos do que o marketing sugere.
        </p>
        <h2>Como diferem de um visto de turista</h2>
        <p>
          Um visto de turista permite-lhe visitar; não permite trabalhar, nem
          sequer para uma entidade patronal estrangeira, e normalmente limita-o a
          30–90 dias. Um visto de nómada permite explicitamente trabalho remoto
          para clientes ou uma entidade patronal <em>fora</em> do país, e dura
          tipicamente um ano ou dois, com a opção de renovar. A contrapartida é a
          papelada: prova de rendimento, seguro, registo criminal limpo e, por
          vezes, uma taxa de candidatura na ordem das centenas.
        </p>
        <h2>O requisito de rendimento é o verdadeiro filtro</h2>
        <p>
          Quase todos os esquemas fixam um rendimento mensal mínimo, e é a
          condição que tramita a maioria das pessoas. Intervalos aproximados que
          vai encontrar:
        </p>
        <ul>
          <li>
            <strong>Fasquia mais baixa</strong> — partes do Sudeste Asiático, da
            América Latina e da Europa Central pedem muitas vezes cerca de
            1.000–2.500 EUR por mês.
          </li>
          <li>
            <strong>Fasquia mais alta</strong> — destinos mais ricos e mais caros
            podem exigir 3.500 EUR ou mais, por vezes o dobro para um casal.
          </li>
          <li>
            <strong>Prova</strong> — conte com mostrar vários meses de extratos
            bancários ou contratos, e não apenas um recibo de vencimento.
          </li>
        </ul>
        <h2>Visto, autorização de residência ou caminho para a cidadania?</h2>
        <p>
          Não confunda um visto de nómada com residência permanente. A maioria é
          temporária e <em>não</em> conta para a cidadania, embora alguns se
          convertam em autorizações de residência mais longas se ficar e pagar
          imposto. Leia as letras miúdas sobre renovações e sobre se o tempo
          passado conta antes de construir planos de longo prazo à sua volta.
        </p>
        <h2>A armadilha fiscal que ninguém anuncia</h2>
        <p>
          Um visto é permissão para ficar; não é uma promessa de que não será
          tributado. Ultrapasse o limiar de residência local — muitas vezes cerca
          de 183 dias — e o seu rendimento mundial pode passar a ser tributável
          aí. Alguns esquemas de nómada preveem uma isenção, muitos não.
          Verifique o tratamento fiscal com um profissional no destino antes de se
          comprometer.
        </p>
        <p>
          Para ver que lugares se adequam ao trabalho remoto, comece pelas nossas{" "}
          <Link href={`/${l}/best/nomad`}>melhores cidades para nómadas digitais</Link>{" "}
          e depois consulte as linhas de imposto e de custo nas respetivas{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link>.
        </p>
      </>
    ),
  },
  "health-insurance-for-expats": {
    title: "Seguro de saúde quando se muda para o estrangeiro: público, privado ou ambos",
    excerpt:
      "O sistema que o cobre na sua terra raramente o acompanha através de uma fronteira. Um olhar prático sobre os esquemas públicos, a cobertura privada e porque os nómadas precisam de algo mais.",
    Body: ({ l }) => (
      <>
        <p>
          A cobertura de saúde é a rubrica que as pessoas orçamentam por último e
          de que se arrependem primeiro. No momento em que parte, o sistema do seu
          país de origem normalmente deixa de pagar, e o que o substitui depende
          inteiramente de como chega e de quanto tempo fica.
        </p>
        <h2>Sistemas públicos: bons, mas não automáticos</h2>
        <p>
          Muitos países têm saúde pública excelente — mas o acesso está ligado à
          residência e, normalmente, ao facto de descontar. Mude-se para um sítio
          como{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlim</Link> com um visto
          de trabalho e vai tipicamente aderir ao sistema legal através de
          descontos na folha de pagamento. Chegue como nómada ou reformado precoce
          sem emprego local e pode ficar de fora durante meses, ou por completo,
          até se qualificar.
        </p>
        <h2>A cobertura privada preenche a lacuna</h2>
        <p>
          O seguro de saúde privado compra rapidez e escolha — e, para os
          recém-chegados, muitas vezes <em>é</em> a única opção até a residência
          ficar resolvida. Nalguns países a prova de cobertura privada é um
          requisito de visto. Também importa em sítios onde o nível público é
          frágil: numa cidade como{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Banguecoque</Link>, a
          maioria dos expatriados depende de hospitais e seguros privados em vez do
          sistema público.
        </p>
        <h2>Porque os nómadas precisam de cobertura internacional</h2>
        <p>
          Uma apólice local pára na fronteira. Se se muda de poucos em poucos
          meses, um{" "}
          <strong>plano de saúde global ou internacional</strong> que o acompanha
          entre países — e cobre uma viagem a casa — costuma fazer mais sentido do
          que remendar apólices locais. O seguro de viagem não é a mesma coisa; é
          para viagens curtas e emergências, não para cuidados continuados.
        </p>
        <h2>O que verificar antes de comprar</h2>
        <ul>
          <li>
            <strong>Âmbito geográfico</strong> — o seu país de origem está
            incluído? Muitos planos mais baratos excluem-no, ou aos EUA.
          </li>
          <li>
            <strong>Condições pré-existentes</strong> — a razão mais comum para uma
            reclamação ser recusada. Declare tudo.
          </li>
          <li>
            <strong>Internamento vs ambulatório</strong> — os planos baratos cobrem
            muitas vezes só estadias hospitalares, não as consultas de rotina.
          </li>
          <li>
            <strong>Renovabilidade e limites de idade</strong> — pode manter a
            apólice à medida que envelhece, e o prémio dispara?
          </li>
        </ul>
        <p>
          Nada disto é aconselhamento médico ou de seguros — a cobertura e a
          elegibilidade variam por nacionalidade e visto, por isso confirme os
          pormenores com um corretor licenciado antes de contar com um plano.
        </p>
      </>
    ),
  },
  "budgeting-a-move-abroad-with-family": {
    title: "Orçamentar uma mudança para o estrangeiro com família: os custos que se acumulam",
    excerpt:
      "Mudar-se sozinho é uma mala e uma caução. Mudar uma família multiplica os custos pontuais e acrescenta escolas, habitação maior e uma margem muito maior.",
    Body: ({ l }) => (
      <>
        <p>
          Uma pessoa sozinha pode mudar-se para o estrangeiro com pouco dinheiro e
          improvisar o resto. Uma família não pode. Os custos não se limitam a
          escalar com o número de pessoas — surgem categorias inteiramente novas, e
          a margem de que precisa cresce mais depressa do que esperaria.
        </p>
        <h2>Os custos pontuais, multiplicados</h2>
        <p>
          Voos, envios, cauções e taxas de visto contam-se todos por pessoa.
          Acrescente a inscrição na escola, mobília nova para um espaço maior e o
          custo de substituir tudo o que não pôde trazer. É comum uma mudança em
          família custar várias vezes o preço de uma mudança a solo antes mesmo de
          a primeira renda ser devida. Mudar-se com um animal acrescenta a sua
          própria rubrica também — vacinas, papelada e transporte à partida, e
          depois uma manutenção fácil de subestimar;{" "}
          <a href="https://pawdget.com/" target="_blank" rel="nofollow noopener">
            o Pawdget detalha quanto custa realmente um cão
          </a>{" "}
          por raça e estado dos EUA.
        </p>
        <h2>As escolas são o fator decisivo</h2>
        <p>
          A educação pode discretamente tornar-se a sua maior rubrica. As escolas
          públicas podem ser gratuitas mas lecionadas na língua local; as escolas
          internacionais resolvem isso mas podem custar tanto como a renda — por
          criança. As suas opções resumem-se normalmente a:
        </p>
        <ul>
          <li>
            <strong>Pública local</strong> — a mais barata, a melhor para a
            integração, a mais difícil ao início se houver uma barreira
            linguística.
          </li>
          <li>
            <strong>Bilingue ou privada local</strong> — um caminho intermédio,
            variável no preço e na disponibilidade.
          </li>
          <li>
            <strong>Internacional</strong> — currículo familiar e ensino em inglês,
            mas orçamente milhares por criança por ano.
          </li>
        </ul>
        <h2>Uma habitação maior muda toda a equação</h2>
        <p>
          Uma família precisa de quartos, e o salto de um T1 para um T3 raramente é
          linear — os apartamentos de dimensão familiar em boas zonas escolares
          têm um prémio. Quando compara cidades, orce a casa que de facto
          arrendaria, não a média. Uma forma rápida de confirmar os números são as
          nossas{" "}
          <Link href={`/${l}/calculators`}>calculadoras</Link> e, se está a ponderar
          comprar em vez de arrendar, a{" "}
          <Link href={`/${l}/calculators/mortgage-calculator`}>
            calculadora de crédito à habitação
          </Link>{" "}
          transforma um preço num valor mensal.
        </p>
        <h2>Construa uma margem maior do que julga precisar</h2>
        <p>
          Com dependentes, &quot;logo se vê&quot; não é um plano. Procure ter seis
          meses do custo de vida do destino poupados antes de partir, e ponha-os à
          prova contra um começo de emprego adiado ou uma oscilação cambial.
          Esticar essa margem é mais fácil numa cidade genuinamente acessível — a
          nossa{" "}
          <Link href={`/${l}/best/cheapest`}>lista de cidades mais baratas</Link> é
          um bom sítio para encontrar uma que continue a cumprir as exigências
          inegociáveis da sua família.
        </p>
      </>
    ),
  },
  "renting-an-apartment-abroad": {
    title: "Arrendar um apartamento no estrangeiro: cauções, contratos e evitar burlas",
    excerpt:
      "O mercado de arrendamento é onde os recém-chegados perdem mais dinheiro e sono. O que esperar de cauções, agentes e contratos — e como detetar cedo uma burla.",
    Body: ({ l }) => (
      <>
        <p>
          Encontrar onde viver é o primeiro teste real de uma nova cidade, e é onde
          os burlões fazem o seu melhor trabalho — porque você está com pressa,
          pouco familiarizado com as normas locais e muitas vezes a procurar antes
          de chegar. Um pouco de estrutura protege o seu dinheiro e os seus nervos.
        </p>
        <h2>Cauções e dinheiro adiantado</h2>
        <p>
          Conte com adiantar muito de uma só vez: tipicamente uma a três rendas de
          caução mais a primeira renda e, por vezes, uma comissão de agente por
          cima. Em mercados competitivos como{" "}
          <Link href={`/${l}/cost-of-living/amsterdam-nl`}>Amesterdão</Link>, os
          senhorios podem pedir ainda mais a inquilinos sem historial local. Saiba
          como as cauções estão protegidas localmente e obtenha sempre um recibo
          assinado a indicar o montante e as condições da sua devolução.
        </p>
        <h2>Leia o contrato antes de assinar seja o que for</h2>
        <p>
          A lei do arrendamento varia imenso. Verifique o período de aviso prévio,
          quem paga reparações e serviços, se os aumentos de renda têm limite e o
          que conta como &quot;desgaste normal&quot; quando sair. Se o contrato só
          estiver na língua local, mande-o traduzir — assinar algo que não consegue
          ler é como começam os litígios. Se só existir em foto ou PDF, uma ferramenta como{" "}
          <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
            o OCRSnip transforma-o em texto
          </a>{" "}
          que pode colar primeiro num tradutor.
        </p>
        <h2>Comissões de agente e como funcionam</h2>
        <p>
          Nalguns países o senhorio paga o agente; noutros paga o inquilino, por
          vezes uma renda inteira. Nenhuma das situações é por si só uma burla — a
          armadilha é não saber qual se aplica antes de visitar. Pergunte à partida
          quem paga a comissão e exatamente o que cobre.
        </p>
        <h2>Detetar uma burla de arrendamento</h2>
        <ul>
          <li>
            <strong>O preço é bom demais</strong> — um apartamento central muito
            abaixo do preço de mercado numa cidade como{" "}
            <Link href={`/${l}/cost-of-living/london-uk`}>Londres</Link> é isco, não
            sorte.
          </li>
          <li>
            <strong>Não o pode visitar</strong> — o &quot;proprietário&quot; está no
            estrangeiro e precisa de uma caução para o reservar. Nunca pague por um
            sítio que não viu, pessoalmente ou através de um contacto de confiança.
          </li>
          <li>
            <strong>Pressão e transferências bancárias</strong> — urgência mais um
            meio de pagamento irreversível é a combinação clássica. Abrande.
          </li>
          <li>
            <strong>Sem contrato escrito</strong> — se resistirem a pôr as
            condições por escrito, afaste-se.
          </li>
        </ul>
        <p>
          Sempre que puder, garanta primeiro alojamento de curta duração e assine
          um contrato longo só depois de ter visitado o sítio e conhecido o
          senhorio. As duas semanas extra num alojamento custam menos do que uma
          caução que nunca recupera.
        </p>
      </>
    ),
  },
  "tax-breaks-for-new-residents": {
    title: "Benefícios fiscais para novos residentes: como funcionam realmente os regimes especiais",
    excerpt:
      "Vários países atraem migrantes qualificados com esquemas de imposto reduzido. Podem transformar as contas — mas vêm com condições, prazos e um prazo de validade.",
    Body: ({ l }) => (
      <>
        <p>
          Para atrair talento e rendimento remoto, vários países oferecem aos
          recém-chegados um desconto fiscal temporário — por vezes drástico. Estes
          regimes especiais podem inclinar uma decisão de relocalização, mas são
          também largamente mal compreendidos, e as regras mudam com frequência.
        </p>
        <h2>O que estes regimes fazem na verdade</h2>
        <p>
          A maioria funciona isentando ou descontando parte do seu rendimento
          durante um número fixo de anos. Portugal aplicou um esquema bem conhecido
          para novos residentes; a Itália ofereceu grandes isenções sobre o
          rendimento a quem transfere para lá a sua residência fiscal; outros dão
          taxas fixas ou exclusões de rendimento estrangeiro. O fio comum: uma
          janela limitada de tratamento favorável para o fazer entrar.
        </p>
        <h2>As condições são estritas</h2>
        <p>
          Um desconto para o qual não se qualifica não vale nada, por isso leia
          primeiro as regras de elegibilidade. Amarras típicas:
        </p>
        <ul>
          <li>
            <strong>Tem de ser genuinamente novo</strong> — normalmente não
            residente fiscal aí nos 5 a 10 anos anteriores.
          </li>
          <li>
            <strong>A profissão ou o tipo de rendimento importa</strong> — alguns
            esquemas só cobrem certos empregos qualificados, pensões ou rendimento
            de fonte estrangeira.
          </li>
          <li>
            <strong>Tem de se registar a tempo</strong> — falhe a janela de
            candidatura após a mudança e pode perder o benefício por completo.
          </li>
          <li>
            <strong>Expira</strong> — são temporários, muitas vezes 5 a 10 anos,
            após os quais se aplicam as taxas normais.
          </li>
        </ul>
        <h2>As ressalvas que ninguém põe na brochura</h2>
        <p>
          Os governos alteram ou encerram estes esquemas com pouco aviso, e um
          regime generoso hoje pode desaparecer antes de você chegar. Também pode
          haver um espinho na origem: o seu país anterior pode continuar a
          tributá-lo, ou pode aplicar-se um imposto de saída quando parte. E uma
          taxa de referência baixa não ajuda se o custo de vida devorar a poupança.
        </p>
        <h2>Como usá-los numa decisão</h2>
        <p>
          Trate um regime especial como um bónus, não como toda a justificação para
          uma mudança. Compare primeiro os fundamentos de base — ponha dois países
          lado a lado, por exemplo{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            Portugal vs Alemanha
          </Link>{" "}
          — e percorra as linhas de imposto de referência nas nossas{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link>. Depois, porque
          estas regras são técnicas e mudam com frequência, confirme os termos
          atuais com um profissional de fiscalidade no destino. Nada aqui é
          aconselhamento fiscal.
        </p>
      </>
    ),
  },
  "visa-free-travel-explained": {
    title:
      "Viagem sem visto, visto à chegada e e-vistos: como funciona realmente a entrada",
    excerpt:
      "Antes de comparar o custo de duas cidades, verifique se sequer consegue entrar. Eis como funciona a entrada para estadias curtas — sem visto, visto à chegada, e-visto ou visto completo — e a única regra que apanha a maioria das pessoas desprevenida.",
    Body: ({ l }) => (
      <>
        <p>
          Uma cidade pode ser perfeita no papel e continuar fora de alcance se a
          fronteira disser que não. As regras de entrada dependem de duas coisas —{" "}
          <strong>o seu passaporte</strong> e <strong>para onde vai</strong> — e
          são elas que decidem se chega sem nada, preenche um formulário online ou
          se candidata com semanas de antecedência. Eis a versão curta, antes das
          letras miudinhas.
        </p>
        <h2>As quatro formas de entrar</h2>
        <ul>
          <li>
            <strong>Sem visto</strong> — basta chegar e recebe um carimbo para um
            número de dias determinado. O regime mais comum para estadias curtas
            entre países amigos.
          </li>
          <li>
            <strong>Visto à chegada (VoA)</strong> — ainda o obtém na fronteira,
            mas paga uma taxa e por vezes faz fila. Comum em grande parte do
            Sudeste Asiático, do Médio Oriente e de África.
          </li>
          <li>
            <strong>e-Visto / autorização de viagem (ETA)</strong> — aprovado
            online antes de voar. Rápido, mas não imediato — candidate-se com
            alguns dias de antecedência. (O ETIAS da UE e esquemas como o ESTA dos
            EUA são deste tipo.)
          </li>
          <li>
            <strong>Visto obrigatório</strong> — uma candidatura completa num
            consulado, com documentos e prazo de resposta. Conte com semanas, não
            dias.
          </li>
        </ul>
        <h2>A regra dos 90/180 em que toda a gente tropeça</h2>
        <p>
          A maioria das estadias sem visto tem um limite, e esse limite é fácil de
          ler mal. O Espaço Schengen — a maior parte da Europa continental —
          permite a muitos visitantes permanecer{" "}
          <strong>90 dias em qualquer janela móvel de 180 dias</strong>. Não são 90
          dias por país e não se reinicia quando salta para o país seguinte: todo o
          espaço conta como um só, e os 180 dias continuam a correr. Se exceder a
          estadia, mesmo por engano, arrisca-se a multas ou a uma proibição de
          entrada. Se a Europa está na sua lista, conte os dias com cuidado.
        </p>
        <h2>É o seu passaporte que decide</h2>
        <p>
          O mesmo destino pode ser sem visto para uma nacionalidade e exigir visto
          a outra — o &quot;poder do passaporte&quot; é apenas o número de lugares
          que o seu passaporte abre sem papelada. Por isso, a única resposta que
          importa é a do <em>seu</em> passaporte para <em>aquele</em> país; a
          experiência de um amigo com um passaporte diferente diz-lhe pouco.
        </p>
        <h2>Visitar não é viver</h2>
        <p>
          Uma ressalva crucial: a entrada sem visto permite-lhe <em>visitar</em>,
          normalmente sem o direito de trabalhar ou permanecer a longo prazo. Para
          se mudar de verdade precisa de uma via de longa duração — uma autorização
          de trabalho, um visto de residência ou de rendimento passivo, ou um{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            visto de nómada digital
          </Link>
          . Encare o carimbo de turista como uma forma de fazer reconhecimento, não
          de se instalar.
        </p>
        <h2>Como verificar o seu caso</h2>
        <p>
          As regras de entrada mudam com frequência e têm consequências reais, por
          isso confirme junto de uma fonte oficial — o portal de imigração ou do
          ministério dos negócios estrangeiros do destino, ou o aconselhamento de
          viagem do seu próprio governo — perto da viagem, e não meses antes. Use as
          nossas{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link> para fazer a
          pré-seleção de onde viveria e depois confirme a via de entrada para o seu
          passaporte antes de reservar seja o que for.
        </p>
      </>
    ),
  },
};

export default pt;
