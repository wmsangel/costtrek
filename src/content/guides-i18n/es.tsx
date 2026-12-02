import Link from "next/link";
import type { GuideContent } from "@/content/guides";

const es: Record<string, GuideContent> = {
  "portugal-d7-d8-visa-guide": {
    title: "Visados D7 y D8 de Portugal: requisitos de ingresos, documentos y si el coste de vida encaja",
    excerpt:
      "Portugal tiene dos visados de residencia para quienes no trabajan para un empleador portugués: el D7 (ingresos pasivos) y el D8 (trabajo remoto). Así se diferencian, cómo se calcula el mínimo de ingresos, qué tienes que presentar y cómo comprobar que Lisboa u Oporto encajan en tu presupuesto.",
    Body: ({ l }) => (
      <>
        <p>
          Portugal es una de las bases europeas más buscadas por quienes trabajan
          en línea o viven de ahorros y pensiones, y sus dos visados de residencia
          relevantes se confunden con facilidad. Esta guía explica la diferencia,
          cómo funciona realmente el mínimo de ingresos (sin una cifra que se
          quedará obsoleta la próxima primavera), qué tendrás que presentar y cómo
          comprobar si el coste de vida encaja con tus ingresos. Es información
          general, no asesoramiento jurídico.
        </p>

        <h2>¿D7 o D8: cuál es el tuyo?</h2>
        <ul>
          <li>
            <strong>D7: ingresos pasivos.</strong> Para quienes obtienen su dinero
            de algo distinto de un empleo en Portugal: una pensión, rentas de
            alquiler, dividendos u otros rendimientos de inversiones. No hace falta
            un empleador portugués. Es popular entre jubilados y personas que se
            retiran antes de tiempo.
          </li>
          <li>
            <strong>D8: trabajo remoto (el visado de «nómada digital»).</strong>{" "}
            Para quienes trabajan a distancia para empleadores o clientes fuera de
            Portugal, como asalariados o como autónomos. Se basa en demostrar un
            salario estable o contratos firmados.
          </li>
        </ul>
        <p>
          Ambos conducen a un <strong>permiso de residencia</strong> —el primero
          suele ser válido unos dos años y se puede renovar—, no a una visita corta.
          Si solo quieres pasar unas semanas o meses en Portugal como visitante, no
          necesitas ninguno de los dos; consulta nuestra guía sobre la{" "}
          <Link href={`/${l}/guides/schengen-90-180-rule-explained`}>
            regla Schengen 90/180
          </Link>
          .
        </p>

        <h2>Cómo funciona el mínimo de ingresos</h2>
        <p>
          Ninguno de los dos visados está atado a una cifra fija en euros grabada en
          piedra. Ambos están vinculados al <strong>salario mínimo nacional</strong>{" "}
          de Portugal, que el Gobierno actualiza cada año; por eso las cifras
          difieren entre artículos escritos en años distintos.
        </p>
        <ul>
          <li>
            <strong>D7:</strong> aproximadamente un salario mínimo al mes para el
            solicitante principal, con un importe adicional por cada familiar que te
            acompañe.
          </li>
          <li>
            <strong>D8:</strong> cuatro veces el salario mínimo al mes, acreditado
            durante los últimos meses (los consulados suelen pedir unos tres).
          </li>
        </ul>
        <p>
          Con el salario mínimo en 920 € al mes en 2026, esa fórmula da unos 920 €
          para el D7 y unos 3.680 € para el D8. Tómalo como un{" "}
          <em>ejemplo de la fórmula</em>, no como una cifra para planificar:
          confirma el salario mínimo vigente y la versión de las normas que aplica
          el consulado ante el que vayas a presentar la solicitud, porque los
          consulados difieren en las expectativas de ahorros y en cuántos meses de
          ingresos hay que acreditar.
        </p>

        <h2>Qué suele hacer falta</h2>
        <ul>
          <li>Un pasaporte en vigor y el formulario de solicitud de visado.</li>
          <li>
            Justificantes de ingresos: extractos de pensión, contratos de alquiler,
            una carta del empleador o contratos con clientes, además de extractos
            bancarios recientes.
          </li>
          <li>Un número de identificación fiscal portugués (NIF) y una cuenta bancaria portuguesa.</li>
          <li>Justificante de alojamiento: un contrato de alquiler o similar.</li>
          <li>Un seguro de salud válido en Portugal.</li>
          <li>Un certificado de antecedentes penales de tu país de origen.</li>
          <li>Un colchón de ahorros (los consulados suelen pedir que se acredite).</li>
        </ul>
        <p>
          Los documentos extranjeros suelen necesitar una <strong>apostilla</strong>{" "}
          y una traducción jurada. Son lo que más tarda, así que empieza por ellos.
        </p>

        <h2>El proceso en tres pasos</h2>
        <ul>
          <li>
            <strong>1. Solicita el visado</strong> en el consulado portugués (o en
            su centro de visados) de tu país de residencia. Te da un plazo de unos
            meses para entrar en Portugal.
          </li>
          <li>
            <strong>2. Entra en Portugal y pide cita para el permiso de
            residencia</strong> en la AIMA, la agencia de inmigración.
          </li>
          <li>
            <strong>3. Renueva</strong> cuando caduque el primer permiso. Las
            opciones a más largo plazo, como la residencia permanente, vienen
            después y tienen sus propias condiciones.
          </li>
        </ul>

        <h2>Impuestos: no des por hecho el antiguo régimen</h2>
        <p>
          El conocido régimen fiscal de «Residente No Habitual» de Portugal se ha
          cerrado a nuevos solicitantes y se ha sustituido por un esquema más
          limitado para profesiones concretas. Como regla general, pasar más de 183
          días al año te convierte en residente fiscal portugués, con tributación
          por tus ingresos mundiales. Habla con un asesor fiscal antes de mudarte.
          Puedes ver los tipos nacionales que seguimos en la{" "}
          <Link href={`/${l}/country/portugal`}>página del país de Portugal</Link>.
        </p>

        <h2>¿Encaja el coste de vida?</h2>
        <p>
          El mínimo de ingresos del visado te dice lo que Portugal aceptará, no lo
          que necesitas tú. El alquiler es lo que más varía: nuestra estimación para
          un piso de un dormitorio es de unos 1.300 $ al mes en{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisboa</Link> y de unos
          1.050 $ en{" "}
          <Link href={`/${l}/cost-of-living/porto-pt`}>Oporto</Link> (son
          estimaciones para un piso en el centro, no presupuestos). Introduce tus
          propios ingresos en la comparación{" "}
          <Link href={`/${l}/compare/lisbon-pt-vs-porto-pt`}>Lisboa vs Oporto</Link>{" "}
          para ver el salario que necesitarías para mantener tu nivel de vida, y lee{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            cuánto salario necesitas para mudarte al extranjero
          </Link>{" "}
          para conocer el método.
        </p>

        <h2>Consulta las fuentes oficiales</h2>
        <p>
          Los requisitos y las tasas cambian, y las consecuencias de una solicitud
          denegada son reales. Confirma las normas vigentes con la{" "}
          <a href="https://aima.gov.pt" target="_blank" rel="nofollow noopener">
            AIMA
          </a>{" "}
          y con el consulado portugués que atienda a tu país antes de pagar
          traducciones o reservar vuelos. Revisado por última vez en diciembre de 2026.
        </p>
        <p>
          ¿Comparas otros países? Consulta{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            los visados para nómadas digitales explicados
          </Link>{" "}
          y{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            cómo funciona la entrada sin visado
          </Link>
          .
        </p>
      </>
    ),
  },
  "schengen-90-180-rule-explained": {
    title: "La regla Schengen 90/180: cuántos días puedes quedarte y cómo contarlos",
    excerpt:
      "Entrar sin visado en Europa no significa quedarse sin límite. Así funciona la regla de 90 días en 180, un ejemplo práctico de cómo contar los días, qué cambia con el nuevo sistema de entradas y salidas y qué pasa si te excedes.",
    Body: ({ l }) => (
      <>
        <p>
          «Puedo quedarme 90 días en Europa» es cierto para millones de viajeros y,
          aun así, sorprende a miles cada año, porque la regla no son 90 días por
          viaje, por país ni por semestre natural. Esta guía muestra exactamente
          cómo funciona el cómputo, con un ejemplo que puedes copiar. Es
          información general, no asesoramiento jurídico.
        </p>

        <h2>La regla en una frase</h2>
        <p>
          Si no necesitas visado para una estancia corta, puedes pasar hasta{" "}
          <strong>90 días en cualquier periodo móvil de 180 días</strong> en el
          espacio Schengen. El espacio cuenta como uno solo: los días en Francia,
          Italia y Grecia suman al mismo total, y pasar al país siguiente no
          reinicia nada.
        </p>
        <p>
          En 2026 el espacio Schengen tiene 29 países: la mayoría de los Estados de
          la UE más Islandia, Liechtenstein, Noruega y Suiza. Irlanda y Chipre están
          en la UE pero <em>no</em> en Schengen, y el Reino Unido no está en ninguno
          de los dos.
        </p>

        <h2>Es una ventana móvil, no un calendario</h2>
        <p>
          En cualquier día dado, mira atrás 180 días (incluido ese día) y cuenta los
          días que pasaste dentro del espacio. Si el total supera 90, te estás
          excediendo. Los días de entrada y de salida cuentan como días completos.
        </p>
        <p>
          <strong>Ejemplo práctico.</strong> Entras el 1 de marzo y sales el 29 de
          abril: 60 días usados. Vuelves el 15 de junio. Mirando 180 días atrás desde
          esa fecha, esos 60 días siguen dentro de la ventana, así que te quedan 30
          días: debes salir a más tardar el 14 de julio. El 14 de julio la ventana suma 60
          + 30 = 90 días, justo el límite. Tus días de marzo y abril solo empiezan a
          salir de la ventana unos seis meses después de haberlos pasado.
        </p>

        <h2>A quién se aplica</h2>
        <ul>
          <li>
            <strong>Viajeros exentos de visado</strong> —por ejemplo, ciudadanos de
            EE. UU., Reino Unido, Canadá y Australia, y de muchos otros países—
            pueden quedarse hasta 90/180 sin visado.
          </li>
          <li>
            <strong>Quienes tienen un visado Schengen de corta duración</strong>{" "}
            están sujetos al mismo máximo de 90/180.
          </li>
          <li>
            <strong>No cubre los permisos de larga duración.</strong> Un visado de
            residencia nacional, como el{" "}
            <Link href={`/${l}/guides/portugal-d7-d8-visa-guide`}>D7 o D8</Link> de
            Portugal, te permite vivir en ese país; es una vía distinta de la de
            visitar.
          </li>
        </ul>

        <h2>Nuevos sistemas fronterizos: qué cambia y qué no</h2>
        <p>
          El{" "}
          <a
            href="https://travel-europe.europa.eu/en/ees"
            target="_blank"
            rel="nofollow noopener"
          >
            Sistema de Entradas y Salidas (EES)
          </a>{" "}
          de la UE sustituye los sellos del pasaporte por un registro digital y
          controla tus días automáticamente, y se prevé la puesta en marcha de la
          autorización de viaje en línea{" "}
          <a
            href="https://travel-europe.europa.eu/en/etias"
            target="_blank"
            rel="nofollow noopener"
          >
            ETIAS
          </a>{" "}
          para visitantes sin visado. Ambos cambian el papeleo, no la regla 90/180,
          y como la frontera ahora registra las fechas exactas, es más fácil
          detectar un exceso involuntario. Las fechas de inicio ya se han retrasado
          antes, así que consulta el sitio oficial de viajes de la UE poco antes de
          viajar.
        </p>

        <h2>Qué pasa si te excedes</h2>
        <p>
          Según el país y la duración del exceso: una multa, la expulsión, una
          prohibición de entrada que puede durar años y una anotación que dificulta
          futuras solicitudes de visado. Es mucho más barato salir unos días antes.
        </p>

        <h2>Consejos para planificar</h2>
        <ul>
          <li>
            Lleva un registro sencillo de las fechas de entrada y salida, y usa la{" "}
            <a
              href="https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-visa-calculator_en"
              target="_blank"
              rel="nofollow noopener"
            >
              calculadora de estancias cortas
            </a>{" "}
            de la propia UE para comprobar un plan antes de reservar.
          </li>
          <li>
            El tiempo fuera de Schengen —el Reino Unido, Irlanda, Chipre y buena
            parte de los Balcanes, por ejemplo— no cuenta para los 90, aunque cada
            uno de esos países tiene su propio límite.
          </li>
          <li>
            ¿Quieres más de 90 días? Mira un visado de residencia o{" "}
            <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
              para nómadas digitales
            </Link>{" "}
            en lugar de alargar una estancia turística.
          </li>
        </ul>
        <p>
          Para los otros tipos de entrada (visado a la llegada, e-visado y visado
          completo), consulta{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            cómo funciona la entrada sin visado
          </Link>
          . Revisado por última vez en diciembre de 2026.
        </p>
      </>
    ),
  },
  "digital-nomad-visa-guide": {
    title: "Visados para nómadas digitales: cómo funcionan y cómo elegir tu base",
    excerpt:
      "Un visado de trabajo remoto te permite vivir en algún lugar de forma legal mientras cobras del extranjero. Esto es lo que realmente es un visado para nómadas digitales, qué comprobar antes de solicitarlo y cómo elegir una ciudad que puedas permitirte.",
    // NOTE: rows 10–12 skipped — this translation has no phrase for "best cities for digital nomads", "cost-of-living budget calculator", or "which nomad visas you can qualify for" in this guide.
    Body: ({ l }) => (
      <>
        <p>
          «Visado para nómadas digitales» es uno de los términos de reubicación
          más buscados, y uno de los peor entendidos. No es un truco ni un sello
          de turista. Es un permiso de residencia concreto que te permite vivir en
          un país de forma legal mientras obtienes tus ingresos de empleadores o
          clientes <em>fuera</em> de ese país. Aquí va la versión honesta y
          práctica.
        </p>

        <h2>Qué es realmente un visado para nómadas digitales</h2>
        <p>
          Un visado de turista te permite visitar; normalmente prohíbe trabajar y
          te limita a unos pocos meses. Un visado para nómadas digitales (a veces
          llamado visado de trabajo remoto o de «trabajador independiente») está
          pensado para personas cuyo empleo viaja con ellas: demuestras que tus
          ingresos vienen del extranjero y, a cambio, obtienes el derecho a residir
          —normalmente <strong>de 6 meses a 2 años</strong>, a menudo renovable—.
          Hoy lo ofrecen decenas de países, desde Portugal, España y Estonia hasta
          los Emiratos Árabes Unidos, Tailandia y varias naciones del Caribe.
        </p>

        <h2>Qué comprobar antes de solicitarlo</h2>
        <p>
          El marketing siempre habla de playas; la decisión siempre está en la
          letra pequeña. Cinco cosas determinan si un visado de nómada te conviene:
        </p>
        <ul>
          <li>
            <strong>Requisito de ingresos.</strong> Casi todos los programas fijan
            un ingreso mensual mínimo —habitualmente entre unos €2,500–€4,000
            aproximadamente—, que se demuestra con nóminas o extractos bancarios
            recientes. Los países más caros exigen umbrales más altos. Si esos
            extractos son PDF o fotos,{" "}
            <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
              una herramienta como OCRSnip los convierte en una hoja de cálculo
              limpia
            </a>{" "}
            para la solicitud.
          </li>
          <li>
            <strong>Impuestos.</strong> Esta es la parte que la gente confunde. Un
            visado es inmigración, no legislación fiscal. Quedarte más de ~183 días
            suele convertirte en <em>residente fiscal</em>, incluso sobre ingresos
            extranjeros, aunque algunos países ofrecen tipos fijos especiales o
            exenciones para los recién llegados. Calcula los impuestos antes de
            enamorarte del lugar.
          </li>
          <li>
            <strong>Duración y renovación.</strong> Un visado de 1 año que no puedes
            renovar es un plan de vida muy distinto de uno de 2 años que conduce a
            la residencia permanente. Comprueba el recorrido, no solo la entrada.
          </li>
          <li>
            <strong>Familia.</strong> Si un cónyuge y los hijos pueden acompañarte
            —y si pueden trabajar o estudiar— varía mucho y cambia las cuentas.
          </li>
          <li>
            <strong>Seguro médico.</strong> Casi todos exigen un seguro médico
            internacional privado para toda la estancia; presupuéstalo desde el
            primer día.
          </li>
        </ul>

        <h2>Luego elige una ciudad que de verdad puedas permitirte</h2>
        <p>
          Cumplir el umbral de ingresos es solo la mitad de la cuestión; la otra
          mitad es lo que ese ingreso <em>compra</em> una vez que llegas. Los mismos
          €3,000/mes son una vida cómoda en{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisboa</Link> o{" "}
          <Link href={`/${l}/cost-of-living/tallinn-ee`}>Tallin</Link> y muy ajustada en{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>Singapur</Link> o{" "}
          <Link href={`/${l}/cost-of-living/zurich-ch`}>Zúrich</Link>. Esa diferencia es justo para lo que sirve esta web:
          consulta las{" "}
          <Link href={`/${l}/best/cheapest`}>ciudades más baratas para vivir</Link>,
          revisa el perfil fiscal y de costes de un país en la{" "}
          <Link href={`/${l}/countries`}>visión general de países</Link> y luego{" "}
          <Link href={`/${l}`}>compara dos ciudades una al lado de la otra</Link>{" "}
          para ver el salario que realmente necesita cada una.
        </p>

        <h2>Una forma sencilla de hacer la preselección</h2>
        <p>
          Trabájalo en este orden: (1) enumera los países cuyo visado de nómada
          cumples realmente por ingresos; (2) descarta aquellos cuyo tratamiento
          fiscal de los ingresos extranjeros sea un impedimento; (3) de lo que
          quede, ordena las ciudades por coste de vida frente a tus ingresos; (4)
          verifica los dos o tres costes que más te importan —alquiler, seguro
          médico e impuestos— frente a una fuente local actualizada. El visado te
          abre la puerta; el coste de vida decide si te quedarías.
        </p>

        <p>
          Una advertencia honesta: las normas de visado y los umbrales de ingresos
          cambian a menudo, y nada de esto es asesoramiento legal ni de inmigración.
          Úsalo para preseleccionar y luego confirma cada requisito en el portal
          oficial del gobierno del país de destino antes de comprometerte.
        </p>
      </>
    ),
  },
  "cost-of-living-index-explained": {
    title: "Qué significa realmente un índice de coste de vida de 100",
    excerpt:
      "Todas las webs de comparación manejan un número, un «índice». Aquí te explicamos qué mide de verdad, por qué la media de EE. UU. es la referencia y cómo leerlo sin dejarte engañar.",
    Body: ({ l }) => (
      <>
        <p>
          Si has navegado por cualquier web de reubicación, habrás visto una
          ciudad descrita con un solo número: un índice de 62, de 154 o de 100.
          Parece preciso, pero la mayoría de la gente no tiene ni idea de qué
          está contando. Aquí va la versión honesta.
        </p>
        <h2>La referencia es una elección, no una ley natural</h2>
        <p>
          Un índice de coste de vida necesita un punto de referencia. En
          CostTrek, y en la mayoría de herramientas en inglés, esa referencia es{" "}
          <strong>la ciudad estadounidense media, fijada en 100</strong>. Así que
          una ciudad con 60 es aproximadamente un 40 % más barata que una ciudad
          americana típica; una ciudad con 150 es alrededor de un 50 % más cara.
          La referencia podría ser igual de bien Londres o la media mundial: los
          números cambiarían, pero la <em>clasificación</em> entre ciudades
          seguiría siendo la misma.
        </p>
        <h2>Qué entra en el número</h2>
        <p>
          Un buen índice combina varias cestas de gasto, no solo el alquiler:
          vivienda, comida y compra, transporte, suministros, sanidad y los
          bienes y servicios del día a día. La vivienda suele tener el mayor peso,
          porque es el coste más grande y más variable. Por eso una ciudad puede
          parecer &quot;barata&quot; en conjunto mientras una categoría concreta
          —digamos, el transporte o la sanidad— resulta cara en realidad.
        </p>
        <h2>Lee el desglose, no solo el titular</h2>
        <p>
          El índice único es un punto de partida, nunca la respuesta. Dos ciudades
          con el mismo número global pueden sentirse completamente distintas: una
          con alquiler barato y comida cara, otra al revés. Abre siempre el
          desglose por categorías y ponderálo según cómo gastas <em>tú</em>. Un
          barrio residencial dependiente del coche y un centro con buen transporte
          golpearán tu presupuesto en lugares muy distintos.
        </p>
        <h2>Los índices son estimaciones: trátalos como tales</h2>
        <p>
          Los precios se mueven constantemente, las divisas oscilan y ningún
          conjunto de datos está perfectamente actualizado para cada ciudad. Usa
          el índice para preseleccionar y comparar, y luego verifica los dos o
          tres costes que más te importan —normalmente el alquiler y los
          impuestos— frente a una fuente local y actualizada antes de decidirte.
        </p>
        <p>
          ¿Listo para verlo en acción?{" "}
          <Link href={`/${l}`}>Compara dos ciudades cualesquiera</Link> o explora
          las{" "}
          <Link href={`/${l}/best/cheapest`}>ciudades más baratas de nuestro índice</Link>.
        </p>
      </>
    ),
  },
  "how-to-compare-cities-before-moving": {
    title: "Cómo comparar dos ciudades antes de mudarte (una lista práctica)",
    excerpt:
      "El alquiler es el titular, pero rara vez es lo que decide una mudanza. Una forma paso a paso de comparar dos ciudades que va más allá del precio de la etiqueta.",
    Body: ({ l }) => (
      <>
        <p>
          Elegir entre dos ciudades suele empezar por el alquiler y acabar en el
          arrepentimiento, porque el alquiler es solo una línea de un presupuesto
          mucho más largo. Aquí tienes una secuencia que atrapa las cosas que la
          gente olvida.
        </p>
        <h2>1. Empieza por el sueldo neto, no por el salario bruto</h2>
        <p>
          Un salario más alto en un país con impuestos elevados puede dejarte con
          menos que un salario modesto en un sitio con carga fiscal baja. Compara
          el <strong>tipo máximo del impuesto sobre la renta</strong> y las
          cotizaciones sociales de cada país, y luego piensa en términos de lo que
          realmente llega a tu cuenta. Nuestras{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link> muestran las
          cifras fiscales principales una al lado de la otra.
        </p>
        <h2>2. Ánclate en el alquiler real, en el barrio que elegirías</h2>
        <p>
          El alquiler medio de una ciudad esconde enormes variaciones. Fíjate en
          un piso de un dormitorio en el <em>centro</em> frente a las{" "}
          <em>afueras</em>, y sé honesto sobre dónde vivirías de verdad. Un
          trayecto 20 minutos más largo puede reducir el alquiler en un tercio.
        </p>
        <h2>3. Convierte tu estilo de vida, no solo tu alquiler</h2>
        <p>
          Suma los costes que reflejan tu rutina: comer fuera, el abono de
          transporte, el gimnasio, los suministros, internet. Quien cocina en casa
          y va en bici vivirá una ciudad de forma completamente distinta a quien
          come fuera y conduce. Usa la herramienta de equivalencia salarial de
          cualquier{" "}
          <Link href={`/${l}`}>página de comparación</Link> para traducir tus
          ingresos actuales en lo que necesitarías para vivir igual en otro sitio.
        </p>
        <h2>4. Sopesa los factores que no son dinero</h2>
        <p>
          La seguridad, la sanidad, la calidad del aire, el clima, la velocidad de
          internet, el idioma y el acceso a visados no aparecen en una cifra de
          alquiler, pero moldean la vida diaria, y algunos son decisivos. Una
          ciudad un 30 % más barata pero que exige un visado que no puedes obtener
          no es en realidad una opción.
        </p>
        <h2>5. Contrasta con gente local</h2>
        <p>
          Los datos acotan el campo; las personas lo confirman. Cuando tengas una
          preselección de dos o tres, busca un foro o un amigo sobre el terreno y
          hazle las preguntas incómodas: fianzas, gastos ocultos, lo difícil que
          es de verdad encontrar piso.
        </p>
        <p>
          Un buen punto de partida:{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisboa</Link>,{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlín</Link> o{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Bangkok</Link>, y luego
          pon tu favorita frente a tu ciudad actual.
        </p>
      </>
    ),
  },
  "salary-you-need-to-move-abroad": {
    title: "¿Cuánto salario necesitas de verdad para mudarte al extranjero?",
    excerpt:
      "La respuesta honesta es «depende de dónde», pero hay una forma sencilla de convertir tus ingresos actuales en un objetivo para cualquier lugar del mundo.",
    Body: ({ l }) => (
      <>
        <p>
          &quot;¿Cuánto necesito ganar allí?&quot; es la pregunta que hay detrás
          de toda reubicación. La buena noticia: puedes responderla con un solo
          cálculo, partiendo de un salario que ya entiendes: el tuyo actual.
        </p>
        <h2>El método de equivalencia</h2>
        <p>
          Para mantener el mismo nivel de vida, multiplica tu salario actual por
          la proporción entre los dos índices de coste. Si tu ciudad tiene un
          índice de 100 y la nueva es 70, necesitas aproximadamente el{" "}
          <strong>70 % de tu salario actual</strong> para vivir igual. Si la nueva
          ciudad es 150, necesitas alrededor de un 50 % más. Cada{" "}
          <Link href={`/${l}`}>página de comparación</Link> hace esto por ti:
          escribe tu salario y lee el equivalente.
        </p>
        <h2>Luego ajusta por impuestos</h2>
        <p>
          La equivalencia funciona sobre el <em>gasto</em>, pero a ti te pagan en{" "}
          <em>bruto</em>. Un país con un tipo máximo del 45 % y fuertes cargas
          sociales necesitará una cifra bruta mayor para alcanzar el mismo neto
          que un país con un tipo plano del 10 %. Consulta las líneas fiscales de
          ambas ciudades antes de traducir la cifra en una oferta de trabajo.
        </p>
        <h2>No olvides los costes puntuales</h2>
        <p>
          Mudarse no es solo el presupuesto mensual. Presupuesta vuelos, una
          fianza (a menudo de 1 a 3 meses de alquiler), tasas de visado, el envío
          o la reposición de muebles, y un colchón para las semanas antes de que
          empiecen tus ingresos. Una regla práctica: ten ahorrados de tres a seis
          meses de los gastos de la nueva ciudad antes de irte. Para convertir
          ese objetivo en una cantidad mensual, una{" "}
          <a href="https://calclumen.com/" target="_blank" rel="nofollow noopener">
            calculadora de objetivos de ahorro
          </a>{" "}
          lo calcula hacia atrás desde la fecha en la que quieres marcharte.
        </p>
        <h2>Dónde rinde más tu dinero</h2>
        <p>
          Si el objetivo es maximizar el poder adquisitivo, fíjate en ciudades
          donde el mismo dólar simplemente compra más; muchas están en el Sudeste
          Asiático, América Latina y Europa Central. Nuestra{" "}
          <Link href={`/${l}/best/cheapest`}>lista de ciudades más baratas</Link> y
          las{" "}
          <Link href={`/${l}/best/nomad`}>mejores ciudades para nómadas digitales</Link>{" "}
          son una forma rápida de detectarlas.
        </p>
      </>
    ),
  },
  "cheapest-places-to-live-and-the-catch": {
    title: "Los lugares más baratos del mundo para vivir, y la trampa",
    excerpt:
      "El alquiler por los suelos es real, pero lo «barato» siempre viene con contrapartidas. Qué buscar más allá del precio cuando un coste de vida bajo te tienta.",
    Body: ({ l }) => (
      <>
        <p>
          Es genuinamente posible vivir bien con una fracción de un presupuesto
          occidental. Pero las ciudades más baratas de cualquier índice comparten
          unos cuantos patrones que conviene entender antes de comprar un billete
          de ida.
        </p>
        <h2>Por qué son baratas</h2>
        <p>
          Un coste de vida bajo suele reflejar salarios locales más bajos y una
          moneda más débil, no un regalo. Eso es estupendo si tus ingresos vienen
          de fuera —un trabajo remoto o unos ahorros— y mucho menos estupendo si
          piensas ganar localmente. El arbitraje solo funciona en un sentido.
        </p>
        <h2>Las contrapartidas que hay que revisar</h2>
        <ul>
          <li>
            <strong>Sanidad</strong>: los sistemas públicos pueden ser precarios;
            presupuesta un seguro privado.
          </li>
          <li>
            <strong>Calidad del aire e infraestructuras</strong>: algunas
            megaciudades de bajo coste tienen contaminación grave o suministros
            poco fiables.
          </li>
          <li>
            <strong>Visados</strong>: una ciudad barata en la que solo puedes
            quedarte 30 días no es un hogar. Comprueba las opciones de residencia
            y de nómada digital.
          </li>
          <li>
            <strong>Banca y logística</strong>: mover dinero, conseguir una SIM o
            firmar un contrato de alquiler puede ser más difícil que en tu país.
          </li>
        </ul>
        <h2>Cómo usar bien una lista de «lo más barato»</h2>
        <p>
          Trátala como un generador de preselección, no como un veredicto. Toma
          las primeras de nuestra{" "}
          <Link href={`/${l}/best/cheapest`}>clasificación de ciudades más baratas</Link>{" "}
          y luego abre la página de cada ciudad y lee las secciones de calidad de
          vida y visados. Un sitio como{" "}
          <Link href={`/${l}/cost-of-living/bishkek-kg`}>Biskek</Link> es
          asombrosamente asequible con un impuesto plano del 10 %, pero querrás
          sopesar los inviernos, la sanidad y la conectividad frente al ahorro.
        </p>
        <p>
          La respuesta correcta es la ciudad más barata que aún cumple <em>tus</em>{" "}
          condiciones innegociables, no el número más bajo de la lista.
        </p>
      </>
    ),
  },
  "taxes-when-you-relocate": {
    title: "Impuestos al reubicarte: IRPF, IVA y lo que te queda",
    excerpt:
      "Dos ciudades pueden tener alquileres idénticos y un sueldo neto radicalmente distinto. Un recorrido en lenguaje claro por los impuestos que deciden cuánto conservas de verdad.",
    Body: ({ l }) => (
      <>
        <p>
          El coste de vida te dice cuánto cuestan las cosas; los impuestos te
          dicen cuánto tienes para gastar en primer lugar. Ignóralos y una ciudad
          &quot;más barata&quot; puede dejarte más pobre sin que te des cuenta.
        </p>
        <h2>Impuesto sobre la renta: el tipo máximo es solo la mitad de la historia</h2>
        <p>
          Los países anuncian un tipo marginal máximo: 10 % en Kirguistán, 45 % en
          Alemania, 0 % en los Emiratos Árabes Unidos. Pero la mayoría de los
          sistemas son progresivos, así que solo pagas el tipo máximo por la renta
          que supera un umbral, y muchos añaden{" "}
          <strong>cotizaciones a la seguridad social</strong> encima que pueden
          rivalizar con el impuesto de portada. Compara tanto la línea del
          impuesto sobre la renta como la de cotizaciones en nuestras{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link>.
        </p>
        <h2>IVA / impuesto sobre ventas: el 5-25 % invisible</h2>
        <p>
          Los impuestos al consumo van incorporados en los precios, así que es
          fácil olvidarlos, y sin embargo van desde alrededor del 5 % hasta más
          del 25 %. Un país con un impuesto sobre la renta bajo pero un IVA
          superior al 20 % recupera parte de eso en la caja. Importa sobre todo a
          quienes gastan localmente una gran parte de sus ingresos.
        </p>
        <h2>Residencia y la regla de los 183 días</h2>
        <p>
          La mayoría de los países te consideran residente fiscal en cuanto pasas
          allí aproximadamente <strong>183 días</strong> al año, momento en el que
          tu renta mundial puede pasar a tributar localmente. Si repartes tu tiempo
          entre países, este es el número más importante que hay que entender, y el
          que más merece asesoramiento profesional.
        </p>
        <h2>Regímenes especiales para recién llegados</h2>
        <p>
          Varios países cortejan a migrantes cualificados y trabajadores remotos
          con esquemas de tributación reducida: Portugal, Italia y otros han tenido
          versiones de estos. Pueden cambiar drásticamente las cuentas, pero tienen
          condiciones y fechas de caducidad. Verifica las reglas vigentes antes de
          confiar en ellos.
        </p>
        <h2>La conclusión</h2>
        <p>
          Antes de comparar alquileres, compara el <em>neto</em>. Pon dos países
          cara a cara —por ejemplo{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            Portugal vs Alemania
          </Link>{" "}
          — y mira juntos el impuesto sobre la renta, el IVA y el salario neto
          medio. Y para cualquier cosa vinculante, habla con un asesor fiscal en el
          país de destino; nada de lo aquí escrito es asesoramiento fiscal.
        </p>
      </>
    ),
  },
  "digital-nomad-visas-explained": {
    title: "Visados de nómada digital: quién califica y cómo funcionan",
    excerpt:
      "Una oleada de países emite ahora visados pensados para trabajadores remotos. Aquí ves en qué se diferencian de un sello de turista, qué ingresos esperan y dónde se quedan cortos.",
    // NOTE: rows 13–16 skipped — this translation has no "Where to look right now" paragraph naming Portugal, Malaysia, Estonia or the UAE.
    Body: ({ l }) => (
      <>
        <p>
          Hace una década, trabajar en remoto desde el extranjero significaba
          vivir de sellos de turista y esperar que nadie hiciera preguntas. Ahora
          decenas de países emiten un{" "}
          <strong>visado de nómada digital</strong> hecho a propósito. Son una
          mejora real, pero son más limitados de lo que sugiere el marketing.
        </p>
        <h2>En qué se diferencian de un visado de turista</h2>
        <p>
          Un visado de turista te permite visitar; no te permite trabajar, ni
          siquiera para un empleador extranjero, y suele limitarte a 30-90 días. Un
          visado de nómada permite explícitamente el trabajo remoto para clientes o
          un empleador <em>fuera</em> del país, y normalmente dura uno o dos años
          con opción a renovar. La contrapartida es el papeleo: prueba de ingresos,
          seguro, antecedentes penales limpios y a veces una tasa de solicitud de
          cientos de euros.
        </p>
        <h2>El requisito de ingresos es el verdadero filtro</h2>
        <p>
          Casi todos los esquemas fijan un ingreso mensual mínimo, y es la
          condición con la que más gente tropieza. Rangos aproximados que verás:
        </p>
        <ul>
          <li>
            <strong>Umbral más bajo</strong>: partes del Sudeste Asiático, América
            Latina y Europa Central suelen pedir en torno a 1000-2500 EUR al mes.
          </li>
          <li>
            <strong>Umbral más alto</strong>: destinos más ricos y caros pueden
            exigir 3500 EUR o más, a veces el doble para una pareja.
          </li>
          <li>
            <strong>Prueba</strong>: cuenta con mostrar varios meses de extractos
            bancarios o contratos, no solo una nómina.
          </li>
        </ul>
        <h2>¿Visado, permiso de residencia o vía a la ciudadanía?</h2>
        <p>
          No confundas un visado de nómada con la residencia permanente. La mayoría
          son temporales y <em>no</em> cuentan para la ciudadanía, aunque algunos
          se convierten en permisos de residencia más largos si te quedas y pagas
          impuestos. Lee la letra pequeña sobre las renovaciones y sobre si el
          tiempo transcurrido cuenta antes de construir planes a largo plazo en
          torno a ello.
        </p>
        <h2>La trampa fiscal que nadie anuncia</h2>
        <p>
          Un visado es permiso para quedarte; no es una promesa de que no te
          cobrarán impuestos. Cruza el umbral de residencia local —a menudo en
          torno a 183 días— y tu renta mundial puede pasar a tributar allí. Algunos
          esquemas de nómada contemplan una exención, muchos no. Verifica el
          tratamiento fiscal con un profesional en el destino antes de decidirte.
        </p>
        <p>
          Para ver qué lugares encajan con el trabajo remoto, empieza por nuestras{" "}
          <Link href={`/${l}/best/nomad`}>mejores ciudades para nómadas digitales</Link>,
          y luego consulta las líneas de impuestos y coste en las{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link> pertinentes.
        </p>
      </>
    ),
  },
  "visa-free-travel-explained": {
    title:
      "Viajar sin visado, visado a la llegada y e-visados: cómo funciona de verdad la entrada",
    excerpt:
      "Antes de comparar el coste de dos ciudades, comprueba si siquiera puedes entrar. Así funciona la entrada para estancias cortas —sin visado, visado a la llegada, e-visado o visado completo— y la única regla con la que tropieza casi todo el mundo.",
    Body: ({ l }) => (
      <>
        <p>
          Una ciudad puede ser perfecta sobre el papel y seguir estando fuera de
          tu alcance si la frontera dice que no. Las normas de entrada dependen de
          dos cosas —<strong>tu pasaporte</strong> y{" "}
          <strong>a dónde vas</strong>— y deciden si te presentas sin nada, rellenas
          un formulario online o lo solicitas con semanas de antelación. Aquí va la
          versión corta, antes de la letra pequeña.
        </p>
        <h2>Las cuatro formas de entrar</h2>
        <ul>
          <li>
            <strong>Sin visado</strong>: simplemente llegas y te ponen un sello por
            un número fijo de días. Es el acuerdo de estancia corta más habitual
            entre países amigos.
          </li>
          <li>
            <strong>Visado a la llegada (VoA)</strong>: lo obtienes igualmente en la
            frontera, pero pagas una tasa y a veces haces cola. Es común en buena
            parte del Sudeste Asiático, Oriente Medio y África.
          </li>
          <li>
            <strong>e-Visado / autorización de viaje (ETA)</strong>: se aprueba
            online antes de volar. Rápido, pero no instantáneo: solicítalo con unos
            días de antelación. (El ETIAS de la UE y esquemas como el ESTA de EE. UU.
            son de este tipo.)
          </li>
          <li>
            <strong>Visado obligatorio</strong>: una solicitud completa en un
            consulado, con documentos y tiempo de tramitación. Planifica en semanas,
            no en días.
          </li>
        </ul>
        <h2>La regla del 90/180 con la que todos tropiezan</h2>
        <p>
          La mayoría de las estancias sin visado tienen un tope, y el tope es fácil
          de malinterpretar. El espacio Schengen —la mayor parte de la Europa
          continental— permite a muchos visitantes quedarse{" "}
          <strong>90 días dentro de cualquier periodo móvil de 180 días</strong>. No
          son 90 días por país y no se reinicia cuando saltas al siguiente: toda la
          zona cuenta como una sola, y los 180 días siguen corriendo. Quedarte de
          más, aunque sea por accidente, te expone a multas o a una prohibición de
          entrada. Si Europa está en tu lista corta, cuenta los días con cuidado.
        </p>
        <h2>Es tu pasaporte el que decide</h2>
        <p>
          El mismo destino puede ser sin visado para una nacionalidad y exigir
          visado a otra: el «poder del pasaporte» no es más que cuántos lugares abre
          tu pasaporte sin papeleo. Así que la única respuesta que importa es la de{" "}
          <em>tu</em> pasaporte para <em>ese</em> país; la experiencia de un amigo
          con un pasaporte distinto te dice poco.
        </p>
        <h2>Visitar no es vivir</h2>
        <p>
          Un matiz crucial: la entrada sin visado te permite <em>visitar</em>, por
          lo general sin derecho a trabajar ni a quedarte a largo plazo. Para
          reubicarte de verdad necesitas una vía de estancia larga: un permiso de
          trabajo, un visado de residencia o de ingresos pasivos, o un{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            visado de nómada digital
          </Link>
          . Toma el sello de turista como una forma de explorar, no de instalarte.
        </p>
        <h2>Cómo comprobar tu caso</h2>
        <p>
          Las normas de entrada cambian a menudo y tienen consecuencias reales, así
          que verifícalas en una fuente oficial —la web de inmigración o del
          ministerio de exteriores del destino, o los consejos de viaje de tu propio
          gobierno— cerca de la fecha del viaje, no meses antes. Usa nuestras{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link> para hacer una
          lista corta de dónde vivirías, y luego confirma la vía de entrada para tu
          pasaporte antes de reservar nada.
        </p>
      </>
    ),
  },
  "health-insurance-for-expats": {
    title: "Seguro médico al mudarte al extranjero: público, privado o ambos",
    excerpt:
      "El sistema que te cubre en casa rara vez te sigue al cruzar una frontera. Una mirada práctica a los esquemas públicos, la cobertura privada y por qué los nómadas necesitan algo más.",
    Body: ({ l }) => (
      <>
        <p>
          La cobertura sanitaria es la línea que la gente presupuesta la última y
          lamenta la primera. En cuanto te vas, el sistema de tu país de origen
          suele dejar de pagar, y lo que lo sustituye depende por completo de cómo
          llegas y cuánto tiempo te quedas.
        </p>
        <h2>Sistemas públicos: buenos, pero no automáticos</h2>
        <p>
          Muchos países tienen una sanidad pública excelente, pero el acceso está
          ligado a la residencia y, normalmente, a cotizar. Múdate a un sitio como{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlín</Link> con un visado
          de trabajo y por lo general te unirás al sistema obligatorio a través de
          las cotizaciones de la nómina. Llega como nómada o jubilado anticipado sin
          empleo local y puedes quedarte fuera durante meses, o del todo, hasta que
          reúnas los requisitos.
        </p>
        <h2>La cobertura privada llena el vacío</h2>
        <p>
          El seguro médico privado compra rapidez y opciones y, para los recién
          llegados, a menudo <em>es</em> la única opción hasta que se resuelve la
          residencia. En algunos países la prueba de cobertura privada es un
          requisito del visado. También importa en lugares donde el nivel público
          es precario: en una ciudad como{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Bangkok</Link>, la mayoría
          de los expatriados dependen de hospitales y seguros privados en lugar del
          sistema público.
        </p>
        <h2>Por qué los nómadas necesitan cobertura internacional</h2>
        <p>
          Una póliza local se detiene en la frontera. Si te mudas cada pocos meses,
          un{" "}
          <strong>plan de salud global o internacional</strong> que te siga entre
          países —y cubra un viaje a casa— suele tener más sentido que ir cosiendo
          pólizas locales. El seguro de viaje no es lo mismo; es para viajes cortos
          y emergencias, no para la atención continuada.
        </p>
        <h2>Qué comprobar antes de contratar</h2>
        <ul>
          <li>
            <strong>Ámbito geográfico</strong>: ¿está incluido tu país de origen?
            Muchos planes más baratos lo excluyen, o excluyen EE. UU.
          </li>
          <li>
            <strong>Condiciones preexistentes</strong>: el motivo más común por el
            que se rechaza una reclamación. Declara todo.
          </li>
          <li>
            <strong>Hospitalización vs ambulatorio</strong>: los planes baratos a
            menudo solo cubren estancias hospitalarias, no las consultas de rutina.
          </li>
          <li>
            <strong>Renovabilidad y límites de edad</strong>: ¿puedes mantener la
            póliza a medida que envejeces, y da un salto la prima?
          </li>
        </ul>
        <p>
          Nada de esto es asesoramiento médico ni de seguros: la cobertura y la
          elegibilidad varían según la nacionalidad y el visado, así que confirma
          los detalles con un corredor autorizado antes de confiar en un plan.
        </p>
      </>
    ),
  },
  "budgeting-a-move-abroad-with-family": {
    title: "Presupuestar una mudanza al extranjero en familia: los costes que se acumulan",
    excerpt:
      "Mudarse solo es una maleta y una fianza. Mudar a una familia multiplica los costes puntuales y añade colegios, una vivienda más grande y un colchón mucho mayor.",
    Body: ({ l }) => (
      <>
        <p>
          Una persona sola puede mudarse al extranjero con lo justo e improvisar el
          resto. Una familia no. Los costes no solo escalan con el número de
          personas: aparecen categorías completamente nuevas, y el colchón que
          necesitas crece más rápido de lo que esperarías.
        </p>
        <h2>Los costes puntuales, multiplicados</h2>
        <p>
          Vuelos, envío, fianzas y tasas de visado se cuentan por persona. Añade la
          matrícula escolar, muebles nuevos para un sitio más grande y el coste de
          reponer todo lo que no pudiste llevarte. Es habitual que una mudanza
          familiar cueste varias veces el precio de una en solitario antes incluso
          de que venza el primer mes de alquiler. Mudarse con una mascota añade
          su propia partida también: vacunas, papeleo y transporte por adelantado,
          y luego un mantenimiento que es fácil subestimar;{" "}
          <a href="https://pawdget.com/" target="_blank" rel="nofollow noopener">
            Pawdget desglosa lo que un perro cuesta de verdad
          </a>{" "}
          por raza y estado de EE. UU.
        </p>
        <h2>Los colegios son el factor decisivo</h2>
        <p>
          La educación puede convertirse silenciosamente en tu mayor partida. Los
          colegios públicos pueden ser gratuitos pero impartir clase en el idioma
          local; los internacionales resuelven eso pero pueden costar tanto como el
          alquiler, por hijo. Tus opciones suelen reducirse a:
        </p>
        <ul>
          <li>
            <strong>Público local</strong>: el más barato, el mejor para la
            integración, el más duro al principio si hay barrera idiomática.
          </li>
          <li>
            <strong>Bilingüe o privado local</strong>: un término medio, variable
            en precio y disponibilidad.
          </li>
          <li>
            <strong>Internacional</strong>: currículo familiar e instrucción en
            inglés, pero presupuesta miles por hijo al año.
          </li>
        </ul>
        <h2>Una vivienda más grande cambia toda la ecuación</h2>
        <p>
          Una familia necesita dormitorios, y el salto de un piso de un dormitorio
          a uno de tres rara vez es lineal: los pisos de tamaño familiar en buenas
          zonas escolares tienen sobreprecio. Cuando compares ciudades, valora la
          vivienda que realmente alquilarías, no la media. Una forma rápida de
          contrastar los números son nuestras{" "}
          <Link href={`/${l}/calculators`}>calculadoras</Link>, y si estás sopesando
          comprar en vez de alquilar, la{" "}
          <Link href={`/${l}/calculators/mortgage-calculator`}>
            calculadora de hipoteca
          </Link>{" "}
          convierte un precio en una cifra mensual.
        </p>
        <h2>Construye un colchón mayor del que crees necesitar</h2>
        <p>
          Con dependientes, &quot;ya lo iré resolviendo&quot; no es un plan.
          Apunta a tener ahorrados seis meses de los gastos de vida del destino
          antes de irte, y ponlo a prueba frente a un inicio de trabajo retrasado o
          una oscilación de la divisa. Estirar ese colchón más lejos es más fácil
          en una ciudad genuinamente asequible: nuestra{" "}
          <Link href={`/${l}/best/cheapest`}>lista de ciudades más baratas</Link> es
          un buen sitio para encontrar una que aún cumpla los innegociables de tu
          familia.
        </p>
      </>
    ),
  },
  "renting-an-apartment-abroad": {
    title: "Alquilar un piso en el extranjero: fianzas, contratos y cómo evitar estafas",
    excerpt:
      "El mercado del alquiler es donde los recién llegados pierden más dinero y más sueño. Qué esperar de fianzas, agentes y contratos, y cómo detectar una estafa a tiempo.",
    Body: ({ l }) => (
      <>
        <p>
          Encontrar dónde vivir es la primera prueba real de una ciudad nueva, y es
          donde los estafadores hacen su mejor trabajo, porque vas con prisa, no
          conoces las normas locales y a menudo buscas antes de llegar. Un poco de
          estructura protege tu dinero y tus nervios.
        </p>
        <h2>Fianzas y dinero por adelantado</h2>
        <p>
          Cuenta con adelantar mucho de una vez: normalmente de una a tres
          mensualidades de fianza más el primer mes de alquiler, y a veces una
          comisión de agencia encima. En mercados competitivos como{" "}
          <Link href={`/${l}/cost-of-living/amsterdam-nl`}>Ámsterdam</Link>, los
          caseros pueden pedir aún más a inquilinos sin historial local. Conoce cómo
          se protegen las fianzas localmente, y consigue siempre un recibo firmado
          que indique el importe y las condiciones para su devolución.
        </p>
        <h2>Lee el contrato antes de firmar nada</h2>
        <p>
          La ley de arrendamientos varía enormemente. Comprueba el plazo de
          preaviso, quién paga las reparaciones y los suministros, si hay tope a las
          subidas de alquiler y qué cuenta como &quot;desgaste normal&quot; cuando
          te vayas. Si el contrato está solo en el idioma local, hazlo traducir:
          firmar algo que no puedes leer es como empiezan las disputas. Si es
          solo una foto o un PDF, una herramienta como{" "}
          <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
            OCRSnip lo convierte en texto
          </a>{" "}
          que puedes pegar en un traductor primero.
        </p>
        <h2>Comisiones de agencia y cómo funcionan</h2>
        <p>
          En algunos países el casero paga al agente; en otros lo hace el
          inquilino, a veces una mensualidad completa. Ninguna de las dos es una
          estafa en sí; la trampa es no saber cuál se aplica antes de ver el piso.
          Pregunta de entrada quién paga la comisión y qué cubre exactamente.
        </p>
        <h2>Cómo detectar una estafa de alquiler</h2>
        <ul>
          <li>
            <strong>El precio es demasiado bueno</strong>: un piso céntrico muy por
            debajo del precio de mercado en una ciudad como{" "}
            <Link href={`/${l}/cost-of-living/london-uk`}>Londres</Link> es cebo, no
            suerte.
          </li>
          <li>
            <strong>No puedes verlo</strong>: el &quot;dueño&quot; está en el
            extranjero y necesita una fianza para reservarlo. Nunca pagues por un
            sitio que no has visto, en persona o a través de un contacto de
            confianza.
          </li>
          <li>
            <strong>Presión y transferencias bancarias</strong>: la urgencia más un
            método de pago irreversible es la combinación clásica. Ve más despacio.
          </li>
          <li>
            <strong>Sin contrato por escrito</strong>: si se resisten a poner los
            términos por escrito, aléjate.
          </li>
        </ul>
        <p>
          Siempre que puedas, asegura primero un alojamiento a corto plazo y firma
          un contrato largo solo después de haber visto el piso y conocido al
          casero. La quincena extra en un alquiler cuesta menos que una fianza que
          no recuperas.
        </p>
      </>
    ),
  },
  "tax-breaks-for-new-residents": {
    title: "Ventajas fiscales para nuevos residentes: cómo funcionan de verdad los regímenes especiales",
    excerpt:
      "Varios países atraen a migrantes cualificados con esquemas de tributación reducida. Pueden transformar las cuentas, pero vienen con condiciones, plazos y una fecha de caducidad.",
    Body: ({ l }) => (
      <>
        <p>
          Para atraer talento e ingresos remotos, varios países ofrecen a los
          recién llegados un descuento fiscal temporal, a veces drástico. Estos
          regímenes especiales pueden inclinar una decisión de reubicación, pero
          también se malinterpretan mucho, y las reglas cambian a menudo.
        </p>
        <h2>Qué hacen en realidad estos regímenes</h2>
        <p>
          La mayoría funcionan eximiendo o descontando parte de tus ingresos
          durante un número fijo de años. Portugal tuvo un esquema muy conocido para
          nuevos residentes; Italia ha ofrecido grandes exenciones sobre la renta a
          quienes trasladan allí su residencia fiscal; otros conceden tipos planos o
          exclusiones para la renta extranjera. El hilo común: una ventana limitada
          de trato favorable para hacerte cruzar la puerta.
        </p>
        <h2>Las condiciones son estrictas</h2>
        <p>
          Un descuento para el que no calificas no vale nada, así que lee primero
          las reglas de elegibilidad. Ataduras típicas:
        </p>
        <ul>
          <li>
            <strong>Debes ser genuinamente nuevo</strong>: normalmente no haber sido
            residente fiscal allí en los 5-10 años anteriores.
          </li>
          <li>
            <strong>La profesión o el tipo de ingreso importa</strong>: algunos
            esquemas solo cubren ciertos empleos cualificados, pensiones o renta de
            origen extranjero.
          </li>
          <li>
            <strong>Tienes que registrarte a tiempo</strong>: si pierdes el plazo de
            solicitud tras mudarte, puedes perder el beneficio por completo.
          </li>
          <li>
            <strong>Caduca</strong>: son temporales, a menudo de 5-10 años, tras los
            cuales se aplican los tipos normales.
          </li>
        </ul>
        <h2>Las salvedades que nadie pone en el folleto</h2>
        <p>
          Los gobiernos cambian o cierran estos esquemas con poco aviso, y un
          régimen generoso hoy puede haber desaparecido antes de que llegues. También
          puede haber un pinchazo en casa: tu país anterior puede seguir cobrándote
          impuestos, o puede aplicarse un impuesto de salida cuando te vayas. Y un
          tipo bajo de portada no sirve de nada si el coste de vida se come el
          ahorro.
        </p>
        <h2>Cómo usarlos en una decisión</h2>
        <p>
          Trata un régimen especial como un extra, no como todo el argumento de una
          mudanza. Compara primero los fundamentos de base —pon dos países uno al
          lado del otro, por ejemplo{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            Portugal vs Alemania
          </Link>{" "}
          — y explora las líneas fiscales principales en nuestras{" "}
          <Link href={`/${l}/countries`}>páginas de países</Link>. Luego, como estas
          reglas son técnicas y cambian con frecuencia, confirma los términos
          vigentes con un asesor fiscal en el destino. Nada de lo aquí escrito es
          asesoramiento fiscal.
        </p>
      </>
    ),
  },
  "cost-of-living-in-singapore": {
    title: "El coste de vida real en Singapur (2026): guía de presupuesto para expatriados",
    excerpt:
      "Singapur figura entre las ciudades más caras del mundo, pero el coste es desigual. Esto es lo que de verdad dispara el presupuesto, lo que se mantiene genuinamente barato y cuánto necesitan realmente una persona sola, una pareja y una familia.",
    // NOTE: rows 2–4 skipped — this translation does not name Tokyo, Kuala Lumpur, or "safest cities we rank".
    Body: ({ l }) => (
      <>
        <p>
          Singapur aparece cerca de lo más alto de casi todas las
          clasificaciones de «ciudades más caras», y los recién llegados se
          preparan para un presupuesto brutal. La realidad es más interesante:
          aquí el coste es <em>desigual</em>, no uniformemente alto. Un par de
          categorías hacen daño de verdad; todo lo demás es sorprendentemente
          manejable, y parte de ello es de primer nivel y barato. Entiende qué es
          qué y Singapur se convierte en un lugar muy habitable —incluso
          sensato— para ganar y ahorrar.
        </p>

        <h2>Por qué Singapur es caro, y por qué eso es solo la mitad de la historia</h2>
        <p>
          Dos cosas dominan un presupuesto en Singapur: la{" "}
          <strong>vivienda</strong> y los <strong>coches</strong>. Los
          alquileres privados son elevados, y tener coche implica comprar primero
          un Certificate of Entitlement (COE) que puede costar más que el propio
          vehículo. Añade un sobreprecio sobre los bienes importados, el alcohol y
          las comidas en restaurante, y de ahí viene esa reputación de precios
          desorbitados. El índice de coste de vida de portada que verás en nuestro{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>
            perfil de ciudad de Singapur
          </Link>{" "}
          está impulsado abrumadoramente por esas partidas.
        </p>

        <h2>Lo que se mantiene genuinamente barato</h2>
        <p>
          La otra cara rara vez aparece en las clasificaciones. El transporte
          público es rápido, limpio y económico: el MRT y los autobuses cubren la
          isla, así que la mayoría de los residentes nunca necesitan coche. Los
          hawker centres sirven una comida completa y buena por unos pocos
          dólares, lo que mantiene el coste de la comida muy por debajo de lo que
          un centro financiero mundial «debería» costar. La sanidad pública es
          excelente y está subvencionada, y la ciudad es extremadamente segura. Si
          tu estilo de vida se apoya en eso —transporte, comida de hawker,
          servicios públicos—, Singapur es una ganga disfrazada de lujo.
        </p>

        <h2>Vivienda: la única decisión que marca todo tu presupuesto</h2>
        <p>
          Nada mueve tu presupuesto en Singapur como dónde y cómo vives. Un condo
          privado en los distritos céntricos es un universo de coste
          completamente distinto de un piso HDB (vivienda pública) más antiguo en
          las afueras, que los extranjeros pueden alquilar y donde vive una gran
          parte de la población. Alquilar una sola habitación en un piso
          compartido es más barato todavía. Decide primero el nivel de vivienda; el
          resto del presupuesto se deriva de ahí. Nuestro{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>perfil de ciudad</Link>{" "}
          incluye cifras de alquiler actuales para el centro y para las afueras.
        </p>

        <h2>¿Necesitas coche? Casi con seguridad, no</h2>
        <p>
          El sistema de COE limita deliberadamente el número de coches, así que el
          derecho a tener uno durante diez años se subasta, y en años ajustados ese
          derecho por sí solo puede superar el precio del coche. Suma el
          aparcamiento, la gasolina y el seguro, y tener coche privado es un lujo
          auténtico. La buena noticia es que no lo echarás de menos: entre el MRT,
          los autobuses y los servicios tipo Grab, la mayoría de los expatriados de
          aquí simplemente no conducen. Prescindir del coche es la mayor palanca
          que tiene un hogar recién llegado sobre sus costes en Singapur.
        </p>

        <h2>Un presupuesto mensual realista según el tipo de hogar</h2>
        <p>
          Como la vivienda oscila tanto, piensa en rangos y fija tus propias
          cifras en lugar de fiarte de un único número. A grandes rasgos:
        </p>
        <ul>
          <li>
            <strong>Una persona sola</strong> que vive con moderación —habitación o
            piso pequeño, comida de hawker, sin coche— puede mantener los costes
            razonables para una ciudad de ingresos altos.
          </li>
          <li>
            <strong>Una pareja</strong> que alquila un piso de un dormitorio en el
            centro o cerca de él sube sobre todo en alquiler; el gasto del día a día
            apenas se duplica.
          </li>
          <li>
            <strong>Una familia</strong> es donde Singapur se gana su reputación:
            un condo más grande más la matrícula de un colegio internacional (a
            menudo tanto como el alquiler, por hijo) puede multiplicar el
            presupuesto.
          </li>
        </ul>
        <p>
          Para poner cifras reales a tu propia situación, pásala por nuestra{" "}
          <Link href={`/${l}/calculators/cost-of-living-budget-calculator`}>
            calculadora de presupuesto de coste de vida
          </Link>{" "}
          —elige Singapur, define tu hogar y tu estilo de vida, y desglosa el mes
          en alquiler, comida, transporte y lo demás.
        </p>

        <h2>El salario que necesitas, y cómo se compara con EE. UU.</h2>
        <p>
          «¿Cuánto necesito ganar en Singapur?» se responde mejor por
          equivalencia: toma un salario que entiendas y escálalo según la
          diferencia de coste. La comparación más buscada es con Estados Unidos, y
          es más ajustada de lo que la gente espera una vez que tienes en cuenta lo
          que Singapur hace de forma barata. Míralo expuesto en{" "}
          <Link href={`/${l}/compare-countries/singapore-vs-united-states`}>
            Singapur vs Estados Unidos
          </Link>
          , y lee el método en nuestra guía sobre{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            el salario que necesitas para mudarte al extranjero
          </Link>
          . El bajo impuesto sobre la renta de Singapur —sin impuesto sobre las
          plusvalías, tipos máximos moderados— significa que tu salario{" "}
          <em>bruto</em> y tu <em>neto</em> están mucho más cerca que en la Europa
          de impuestos altos, lo que favorece aún más la comparación.
        </p>

        <h2>Cómo entrar: permisos de trabajo, en breve</h2>
        <p>
          La mayoría de los profesionales extranjeros llegan con un Employment
          Pass vinculado a una oferta de trabajo por encima de un umbral salarial,
          con otros permisos para perfiles de cualificación media y emprendedores.
          Las reglas y los umbrales cambian con regularidad, así que tómalo como
          orientación, no como asesoramiento: las líneas de impuestos y economía del
          país están en nuestra{" "}
          <Link href={`/${l}/countries`}>visión general de países</Link>, y deberías
          confirmar los criterios vigentes de los permisos en el portal oficial del
          gobierno.
        </p>

        <h2>Entonces, ¿merece la pena Singapur?</h2>
        <p>
          Para quien gana mucho, para una familia que valora la seguridad, los
          colegios y la sanidad, o para cualquiera que quiera una base limpia y
          eficiente en Asia, Singapur puede ser a la vez cómodo <em>y</em> un buen
          lugar para ahorrar, precisamente porque los impuestos son bajos y lo
          esencial es barato. Es más ajustado para las familias comprometidas con
          la escolarización internacional y un condo céntrico, y para cualquiera
          cuyo estilo de vida dependa de un coche. Resuelve con honestidad las
          preguntas de la vivienda y el coche y sabrás tu respuesta. ¿No tienes
          claro que Singapur sea siquiera la opción adecuada? Nuestra{" "}
          <Link href={`/${l}/find-your-city`}>herramienta para encontrar tu ciudad</Link>{" "}
          clasifica las ciudades según lo que te importa a ti.
        </p>
        <p>
          Una advertencia honesta: las cifras que hay detrás de las comparaciones
          de coste de vida son estimaciones que se mueven con los alquileres y los
          tipos de cambio, y nada de lo aquí escrito es asesoramiento financiero ni
          de inmigración. Úsalo para planificar y luego confirma los dos o tres
          números que más importan —alquiler, escolarización y tu permiso— con una
          fuente local actualizada antes de comprometerte.
        </p>
      </>
    ),
  },
};

export default es;
