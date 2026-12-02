import Link from "next/link";
import type { GuideContent } from "@/content/guides";

const fr: Record<string, GuideContent> = {
  "cost-of-living-in-singapore": {
    title: "Le vrai coût de la vie à Singapour (2026) : guide de budget pour expatriés",
    excerpt:
      "Singapour figure parmi les villes les plus chères du monde — mais le coût y est déséquilibré. Voici ce qui pèse réellement sur le budget, ce qui reste franchement bon marché, et combien il faut vraiment à une personne seule, à un couple et à une famille.",
    // NOTE: rows 2–4 skipped — this translation does not name Tokyo, Kuala Lumpur, or "safest cities we rank".
    Body: ({ l }) => (
      <>
        <p>
          Singapour se place presque toujours en tête des classements des
          &laquo; villes les plus chères &raquo;, et les nouveaux arrivants
          s&apos;attendent à un budget impitoyable. La réalité est plus
          intéressante : le coût y est <em>déséquilibré</em>, pas uniformément
          élevé. Deux ou trois postes font de vrais dégâts ; tout le reste est
          étonnamment gérable, et une partie est à la fois d&apos;excellente
          qualité et bon marché. Comprenez ce qui relève de l&apos;un ou de
          l&apos;autre et Singapour devient un endroit très vivable — et même
          judicieux — pour gagner sa vie et épargner.
        </p>

        <h2>Pourquoi Singapour est cher — et pourquoi ce n&apos;est que la moitié de l&apos;histoire</h2>
        <p>
          Deux choses dominent un budget singapourien : le{" "}
          <strong>logement</strong> et les <strong>voitures</strong>. Les loyers
          privés sont élevés, et posséder une voiture suppose d&apos;abord
          d&apos;acheter un Certificate of Entitlement (COE) qui peut coûter plus
          cher que le véhicule lui-même. Ajoutez une surtaxe sur les produits
          importés, l&apos;alcool et les repas au restaurant, et voilà
          d&apos;où vient cette réputation vertigineuse. L&apos;indice du coût de
          la vie que vous verrez sur notre{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>
            profil de la ville de Singapour
          </Link>{" "}
          est porté très majoritairement par ces lignes.
        </p>

        <h2>Ce qui reste franchement bon marché</h2>
        <p>
          Le revers de la médaille apparaît rarement dans les classements. Les
          transports en commun sont rapides, propres et peu coûteux — le MRT et
          les bus couvrent toute l&apos;île, de sorte que la plupart des
          habitants n&apos;ont jamais besoin de voiture. Les hawker centres
          servent un repas complet et de qualité pour quelques dollars, ce qui
          maintient le coût de l&apos;alimentation bien en dessous de ce qu&apos;un
          grand centre financier mondial &quot;devrait&quot; coûter. La santé
          publique est excellente et subventionnée, et la ville est extrêmement
          sûre. Si votre mode de vie repose sur ces atouts — transports, cuisine
          des hawker centres, services publics — Singapour est une aubaine
          déguisée en folie.
        </p>

        <h2>Le logement : la seule décision qui fixe tout votre budget</h2>
        <p>
          Rien ne fait bouger votre budget singapourien autant que l&apos;endroit
          et la façon dont vous vous logez. Un condo privé dans les quartiers
          centraux appartient à un tout autre univers de coûts qu&apos;un
          ancien appartement HDB (logement public) en banlieue, que les
          étrangers peuvent louer et où vit une large part de la population. Louer
          une simple chambre dans un appartement partagé revient encore moins
          cher. Décidez d&apos;abord du niveau de logement ; le reste du budget en
          découle. Notre{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>profil de la ville</Link>{" "}
          indique les loyers actuels au centre et à l&apos;extérieur.
        </p>

        <h2>Avez-vous besoin d&apos;une voiture ? Presque certainement pas</h2>
        <p>
          Le système du COE plafonne volontairement le nombre de voitures : un
          droit de dix ans à en posséder une est mis aux enchères — et, les
          années tendues, il peut à lui seul dépasser le prix du véhicule.
          Ajoutez le stationnement, l&apos;essence et l&apos;assurance, et
          posséder une voiture devient un véritable luxe. La bonne nouvelle, c&apos;est
          qu&apos;elle ne vous manquera pas : entre le MRT, les bus et les VTC, la
          plupart des expatriés ici ne conduisent tout simplement pas. Renoncer à
          la voiture est le plus grand levier dont dispose un foyer qui arrive
          pour maîtriser ses coûts à Singapour.
        </p>

        <h2>Un budget mensuel réaliste selon le foyer</h2>
        <p>
          Comme le logement varie énormément, raisonnez en fourchettes et fixez
          vos propres chiffres plutôt que de vous fier à un montant unique. À
          grands traits :
        </p>
        <ul>
          <li>
            <strong>Une personne seule</strong> vivant modestement — chambre ou
            petit appartement, cuisine des hawker centres, pas de voiture — peut
            garder des coûts raisonnables pour une ville à hauts revenus.
          </li>
          <li>
            <strong>Un couple</strong> louant un deux-pièces dans le centre ou à
            proximité voit surtout grimper le loyer ; les dépenses du quotidien
            doublent à peine.
          </li>
          <li>
            <strong>Une famille</strong>, c&apos;est là que Singapour mérite sa
            réputation : un condo plus grand plus les frais d&apos;école
            internationale (souvent autant que le loyer, par enfant) peuvent
            multiplier le budget.
          </li>
        </ul>
        <p>
          Pour poser des chiffres réels sur votre situation, passez-la dans notre{" "}
          <Link href={`/${l}/calculators/cost-of-living-budget-calculator`}>
            calculateur de budget du coût de la vie
          </Link>{" "}
          — choisissez Singapour, réglez votre foyer et votre mode de vie, et il
          répartit le mois entre loyer, alimentation, transport et le reste.
        </p>

        <h2>Le salaire nécessaire — et sa comparaison avec les États-Unis</h2>
        <p>
          &quot;Combien dois-je gagner à Singapour ?&quot; se répond au mieux par
          l&apos;équivalence : partez d&apos;un salaire que vous comprenez et
          ajustez-le selon l&apos;écart de coût. La comparaison la plus recherchée
          se fait avec les États-Unis, et elle est plus serrée qu&apos;on ne le
          croit une fois pris en compte ce que Singapour fait à bas prix. Voyez-la
          détaillée sur{" "}
          <Link href={`/${l}/compare-countries/singapore-vs-united-states`}>
            Singapour contre les États-Unis
          </Link>
          , et lisez la méthode dans notre guide sur{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            le salaire nécessaire pour s&apos;expatrier
          </Link>
          . Le faible impôt sur le revenu de Singapour — pas d&apos;impôt sur les
          plus-values, des taux supérieurs modérés — fait que votre{" "}
          <em>brut</em> et votre <em>net</em> sont bien plus proches qu&apos;en
          Europe fortement taxée, ce qui flatte encore la comparaison.
        </p>

        <h2>Y entrer : les permis de travail, en bref</h2>
        <p>
          La plupart des professionnels étrangers arrivent avec un Employment Pass
          lié à une offre d&apos;emploi au-dessus d&apos;un seuil de salaire,
          d&apos;autres permis existant pour les postes de qualification
          intermédiaire et les entrepreneurs. Les règles et les seuils changent
          régulièrement, alors prenez ceci comme une orientation, pas comme un
          conseil — les lignes fiscales et économiques du pays figurent sur notre{" "}
          <Link href={`/${l}/countries`}>aperçu des pays</Link>, et vous devriez
          confirmer les critères en vigueur sur le portail gouvernemental
          officiel.
        </p>

        <h2>Alors, Singapour en vaut-il la peine ?</h2>
        <p>
          Pour un haut revenu, une famille qui accorde de l&apos;importance à la
          sécurité, aux écoles et à la santé, ou quiconque cherche une base propre
          et efficace en Asie, Singapour peut être à la fois confortable{" "}
          <em>et</em> un endroit solide pour épargner — précisément parce que
          l&apos;impôt est faible et les choses essentielles bon marché. C&apos;est
          le plus serré pour les familles attachées à la scolarité internationale
          et à un condo central, et pour quiconque dépend d&apos;une voiture.
          Tranchez honnêtement les questions du logement et de la voiture et vous
          connaîtrez votre réponse. Pas sûr que Singapour soit même le bon choix ?
          Notre{" "}
          <Link href={`/${l}/find-your-city`}>outil pour trouver votre ville</Link>{" "}
          classe les villes selon ce qui compte pour vous.
        </p>
        <p>
          Une mise en garde honnête : les chiffres derrière les comparaisons de
          coût de la vie sont des estimations qui évoluent avec les loyers et les
          taux de change, et rien ici ne constitue un conseil financier ou en
          matière d&apos;immigration. Servez-vous-en pour planifier, puis confirmez
          les deux ou trois chiffres qui comptent le plus — loyer, scolarité et
          votre permis — auprès d&apos;une source locale à jour avant de vous
          engager.
        </p>
      </>
    ),
  },
  "visa-free-travel-explained": {
    title: "Voyage sans visa, visa à l'arrivée et e-visas : comment fonctionne vraiment l'entrée",
    excerpt:
      "Avant de comparer le coût de deux villes, vérifiez si vous pouvez seulement y entrer. Voici comment fonctionne l'entrée pour un court séjour — sans visa, visa à l'arrivée, e-visa ou visa complet — et la seule règle qui piège la plupart des gens.",
    Body: ({ l }) => (
      <>
        <p>
          Une ville peut être parfaite sur le papier et rester hors de portée si la
          frontière dit non. Les règles d&apos;entrée dépendent de deux choses —{" "}
          <strong>votre passeport</strong> et <strong>votre destination</strong> — et
          elles déterminent si vous vous présentez sans rien, remplissez un formulaire
          en ligne, ou déposez une demande des semaines à l&apos;avance. Voici la
          version courte, avant les petites lignes.
        </p>
        <h2>Les quatre façons d&apos;entrer</h2>
        <ul>
          <li>
            <strong>Sans visa</strong> — vous arrivez simplement et obtenez un tampon
            pour un nombre de jours défini. L&apos;arrangement de court séjour le plus
            courant entre pays amis.
          </li>
          <li>
            <strong>Visa à l&apos;arrivée (VoA)</strong> — vous l&apos;obtenez encore à
            la frontière, mais vous payez des frais et faites parfois la queue. Fréquent
            dans une grande partie de l&apos;Asie du Sud-Est, du Moyen-Orient et de
            l&apos;Afrique.
          </li>
          <li>
            <strong>e-Visa / autorisation de voyage (ETA)</strong> — approuvé en ligne
            avant de prendre l&apos;avion. Rapide, mais pas instantané — déposez votre
            demande quelques jours à l&apos;avance. (L&apos;ETIAS de l&apos;UE et des
            dispositifs comme l&apos;ESTA américain relèvent de ce type.)
          </li>
          <li>
            <strong>Visa requis</strong> — une demande complète auprès d&apos;un
            consulat, avec des documents et des délais. Comptez en semaines, pas en
            jours.
          </li>
        </ul>
        <h2>La règle des 90/180 sur laquelle tout le monde trébuche</h2>
        <p>
          La plupart des séjours sans visa sont plafonnés, et le plafond est facile à
          mal interpréter. L&apos;espace Schengen — l&apos;essentiel de l&apos;Europe
          continentale — permet à de nombreux visiteurs de rester{" "}
          <strong>90 jours sur toute période glissante de 180 jours</strong>. Ce ne
          sont pas 90 jours par pays et le compteur ne se remet pas à zéro quand vous
          passez au pays suivant : l&apos;ensemble de la zone compte comme un seul
          espace, et les 180 jours continuent de glisser. Un dépassement, même
          involontaire, vous expose à des amendes ou à une interdiction
          d&apos;entrée. Si l&apos;Europe figure sur votre liste, comptez les jours avec
          soin.
        </p>
        <h2>C&apos;est votre passeport qui décide</h2>
        <p>
          Une même destination peut être sans visa pour une nationalité et exiger un
          visa pour une autre — la &laquo; puissance du passeport &raquo; n&apos;est
          que le nombre d&apos;endroits que votre passeport ouvre sans paperasse. La
          seule réponse qui compte est donc celle qui concerne <em>votre</em> passeport
          pour <em>ce</em> pays ; l&apos;expérience d&apos;un ami avec un autre
          passeport ne vous apprend pas grand-chose.
        </p>
        <h2>Visiter n&apos;est pas vivre</h2>
        <p>
          Un piège essentiel : l&apos;entrée sans visa vous permet de{" "}
          <em>visiter</em>, généralement sans le droit de travailler ou de rester sur
          le long terme. Pour vous installer réellement, il vous faut une voie de
          long séjour — un permis de travail, un visa de résidence ou de revenu
          passif, ou un{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            visa nomade numérique
          </Link>
          . Considérez le tampon touristique comme un moyen de repérer les lieux, pas
          de s&apos;y établir.
        </p>
        <h2>Comment vérifier votre cas</h2>
        <p>
          Les règles d&apos;entrée changent souvent et ont de vraies conséquences,
          alors vérifiez auprès d&apos;une source officielle — le site de
          l&apos;immigration ou du ministère des affaires étrangères de la destination,
          ou les conseils aux voyageurs de votre propre gouvernement — peu avant votre
          voyage, pas des mois à l&apos;avance. Servez-vous de nos{" "}
          <Link href={`/${l}/countries`}>pages pays</Link> pour présélectionner où vous
          vivriez, puis confirmez la voie d&apos;entrée pour votre passeport avant de
          réserver quoi que ce soit.
        </p>
      </>
    ),
  },
  "portugal-d7-d8-visa-guide": {
    title: "Visas D7 et D8 du Portugal : conditions de revenus, documents et coût de la vie",
    excerpt:
      "Le Portugal propose deux visas de résidence aux personnes qui ne travaillent pas pour un employeur portugais : le D7 (revenus passifs) et le D8 (travail à distance). Voici en quoi ils diffèrent, comment se calcule le seuil de revenus, quels documents déposer, et comment vérifier que Lisbonne ou Porto cadre avec votre budget.",
    Body: ({ l }) => (
      <>
        <p>
          Le Portugal est l&apos;une des bases européennes les plus recherchées par
          ceux qui travaillent en ligne ou vivent de leurs économies et de leur
          retraite — et ses deux visas de résidence concernés se confondent
          facilement. Ce guide explique la différence, le fonctionnement réel du
          seuil de revenus (sans citer un chiffre qui sera périmé dès le printemps
          prochain), ce qu&apos;il faudra déposer, et comment vérifier que le coût
          de la vie correspond à vos revenus. Ce sont des informations générales,
          pas un avis juridique.
        </p>

        <h2>D7 ou D8 : lequel est le vôtre ?</h2>
        <ul>
          <li>
            <strong>D7 — revenus passifs.</strong> Pour les personnes dont l&apos;argent
            ne vient pas d&apos;un emploi au Portugal : une pension, des revenus
            locatifs, des dividendes ou d&apos;autres rendements de placements. Aucun
            employeur portugais n&apos;est nécessaire. Très prisé des retraités et de
            ceux qui partent en retraite anticipée.
          </li>
          <li>
            <strong>D8 — travail à distance (le visa &laquo; nomade numérique &raquo;).</strong>{" "}
            Pour ceux qui travaillent à distance pour des employeurs ou des clients
            hors du Portugal, comme salariés ou comme indépendants. Il repose sur la
            preuve d&apos;un salaire régulier ou de contrats signés.
          </li>
        </ul>
        <p>
          Les deux mènent à un <strong>titre de séjour</strong> — le premier est
          généralement valable environ deux ans et renouvelable — et non à une simple
          visite. Si vous voulez seulement passer quelques semaines ou quelques mois
          au Portugal en visiteur, vous n&apos;avez besoin ni de l&apos;un ni de
          l&apos;autre ; voir notre guide sur la{" "}
          <Link href={`/${l}/guides/schengen-90-180-rule-explained`}>
            règle Schengen des 90/180 jours
          </Link>
          .
        </p>

        <h2>Comment fonctionne le seuil de revenus</h2>
        <p>
          Aucun des deux visas n&apos;est lié à un montant en euros gravé dans le
          marbre. Tous deux sont indexés sur le{" "}
          <strong>salaire minimum national</strong> du Portugal, que le gouvernement
          révise chaque année — ce qui explique précisément pourquoi les chiffres
          diffèrent d&apos;un article à l&apos;autre selon l&apos;année de rédaction.
        </p>
        <ul>
          <li>
            <strong>D7 :</strong> environ un salaire minimum par mois pour le
            demandeur principal, avec un supplément pour chaque membre de la famille
            qui vous accompagne.
          </li>
          <li>
            <strong>D8 :</strong> quatre fois le salaire minimum par mois, justifié
            sur les derniers mois (les consulats en demandent généralement environ
            trois).
          </li>
        </ul>
        <p>
          Avec un salaire minimum de 920 € par mois en 2026, cette formule donne
          environ 920 € pour le D7 et environ 3 680 € pour le D8. Voyez-y un{" "}
          <em>exemple de la formule</em>, pas un chiffre sur lequel bâtir vos
          plans : confirmez le salaire minimum en vigueur et la version des règles
          appliquée par le consulat auquel vous vous adresserez, car les consulats
          diffèrent dans leurs attentes en matière d&apos;économies et dans le
          nombre de mois de revenus à justifier.
        </p>

        <h2>Ce qu&apos;il faut généralement fournir</h2>
        <ul>
          <li>Un passeport valide et le formulaire de demande de visa.</li>
          <li>
            Des justificatifs de revenus — relevés de pension, contrats de location,
            lettre d&apos;employeur ou contrats clients, ainsi que des relevés
            bancaires récents.
          </li>
          <li>Un numéro fiscal portugais (NIF) et un compte bancaire portugais.</li>
          <li>Un justificatif de logement — un bail ou équivalent.</li>
          <li>Une assurance santé valable au Portugal.</li>
          <li>Un extrait de casier judiciaire de votre pays d&apos;origine.</li>
          <li>Un matelas d&apos;économies (les consulats demandent en général d&apos;en justifier).</li>
        </ul>
        <p>
          Les documents étrangers exigent souvent une <strong>apostille</strong> et
          une traduction assermentée. Ce sont les démarches les plus longues :
          commencez par elles.
        </p>

        <h2>Le processus en trois étapes</h2>
        <ul>
          <li>
            <strong>1. Déposer la demande de visa</strong> auprès du consulat du
            Portugal (ou de son centre de visas) dans votre pays de résidence. Il
            vous laisse une fenêtre de quelques mois pour entrer au Portugal.
          </li>
          <li>
            <strong>2. Entrer au Portugal et réserver votre rendez-vous pour le titre
            de séjour</strong> auprès de l&apos;AIMA, l&apos;agence de l&apos;immigration.
          </li>
          <li>
            <strong>3. Renouveler</strong> à l&apos;expiration du premier titre. Les
            options à plus long terme, comme la résidence permanente, viennent
            ensuite et ont leurs propres conditions.
          </li>
        </ul>

        <h2>Fiscalité : ne comptez pas sur l&apos;ancien régime</h2>
        <p>
          Le célèbre régime fiscal du &laquo; résident non habituel &raquo; du
          Portugal est fermé aux nouveaux demandeurs et remplacé par un dispositif
          plus restreint, réservé à certaines professions. En règle générale, passer
          plus de 183 jours dans l&apos;année fait de vous un résident fiscal
          portugais, imposé sur vos revenus mondiaux. Consultez un conseiller fiscal
          avant de partir. Vous trouverez les taux nationaux que nous suivons sur la{" "}
          <Link href={`/${l}/country/portugal`}>page pays du Portugal</Link>.
        </p>

        <h2>Le coût de la vie est-il compatible ?</h2>
        <p>
          Le seuil de revenus d&apos;un visa vous dit ce que le Portugal accepte, pas
          ce dont vous avez besoin. Le loyer est le plus gros facteur de variation :
          notre estimation pour un une-pièce est d&apos;environ 1 300 $ par mois à{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisbonne</Link> et
          d&apos;environ 1 050 $ à{" "}
          <Link href={`/${l}/cost-of-living/porto-pt`}>Porto</Link> (ce sont des
          estimations pour un appartement en centre-ville, pas des devis). Entrez vos
          propres revenus dans la comparaison{" "}
          <Link href={`/${l}/compare/lisbon-pt-vs-porto-pt`}>Lisbonne vs Porto</Link>{" "}
          pour voir le salaire nécessaire à votre niveau de vie, et lisez{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            quel salaire il faut pour s&apos;installer à l&apos;étranger
          </Link>{" "}
          pour la méthode.
        </p>

        <h2>Vérifiez les sources officielles</h2>
        <p>
          Les conditions et les frais changent, et les conséquences d&apos;un refus
          sont bien réelles. Confirmez les règles en vigueur auprès de l&apos;
          <a href="https://aima.gov.pt" target="_blank" rel="nofollow noopener">
            AIMA
          </a>{" "}
          et du consulat du Portugal qui dessert votre pays avant de payer des
          traductions ou de réserver des vols. Dernière vérification : décembre 2026.
        </p>
        <p>
          Vous comparez d&apos;autres pays ? Voir{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            les visas pour nomades numériques expliqués
          </Link>{" "}
          et{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            comment fonctionne l&apos;entrée sans visa
          </Link>
          .
        </p>
      </>
    ),
  },
  "schengen-90-180-rule-explained": {
    title: "La règle Schengen des 90/180 jours : combien de temps rester et comment compter",
    excerpt:
      "Sans visa en Europe ne veut pas dire sans limite. Voici comment fonctionne la règle des 90 jours sur 180, un exemple concret de décompte, ce que change le nouveau système d'entrée/sortie, et ce qui arrive en cas de dépassement.",
    Body: ({ l }) => (
      <>
        <p>
          &laquo; Je peux rester 90 jours en Europe &raquo; est vrai pour des
          millions de voyageurs et piège pourtant des milliers de personnes chaque
          année — car la règle ne vaut pas 90 jours par voyage, par pays ou par
          semestre civil. Ce guide montre exactement comment fonctionne le décompte,
          avec un exemple que vous pouvez reprendre. Ce sont des informations
          générales, pas un avis juridique.
        </p>

        <h2>La règle en une phrase</h2>
        <p>
          Si vous n&apos;avez pas besoin de visa pour un court séjour, vous pouvez
          passer jusqu&apos;à <strong>90 jours sur toute période glissante de 180
          jours</strong> dans l&apos;espace Schengen. La zone compte comme un seul
          ensemble : les jours passés en France, en Italie et en Grèce vont dans le
          même total, et passer au pays suivant ne remet rien à zéro.
        </p>
        <p>
          En 2026, l&apos;espace Schengen compte 29 pays — la plupart des États de
          l&apos;UE plus l&apos;Islande, le Liechtenstein, la Norvège et la Suisse.
          L&apos;Irlande et Chypre sont dans l&apos;UE mais <em>pas</em> dans Schengen,
          et le Royaume-Uni n&apos;est dans ni l&apos;un ni l&apos;autre.
        </p>

        <h2>C&apos;est une fenêtre glissante, pas un calendrier</h2>
        <p>
          Pour un jour donné, remontez 180 jours en arrière (en comptant ce jour) et
          comptez les jours passés dans la zone. Si le total dépasse 90, vous êtes en
          situation de dépassement. Les jours d&apos;entrée et de sortie comptent
          chacun comme un jour complet.
        </p>
        <p>
          <strong>Exemple concret.</strong> Vous entrez le 1er mars et partez le 29
          avril : 60 jours utilisés. Vous revenez le 15 juin. En remontant 180 jours
          depuis cette date, ces 60 jours sont toujours dans la fenêtre, il vous reste
          donc 30 jours — vous devez partir au plus tard le 14 juillet. Le 14 juillet, la
          fenêtre contient 60 + 30 = 90 jours, exactement la limite. Vos jours de mars
          et d&apos;avril ne commencent à sortir de la fenêtre qu&apos;environ six mois
          après les avoir passés.
        </p>

        <h2>Qui est concerné</h2>
        <ul>
          <li>
            <strong>Les voyageurs exemptés de visa</strong> — par exemple les
            citoyens des États-Unis, du Royaume-Uni, du Canada et de l&apos;Australie,
            et de nombreux autres pays — peuvent séjourner jusqu&apos;à 90/180 sans
            visa.
          </li>
          <li>
            <strong>Les titulaires d&apos;un visa Schengen de court séjour</strong>{" "}
            sont soumis au même maximum de 90/180.
          </li>
          <li>
            <strong>Elle ne couvre pas les titres de long séjour.</strong> Un visa de
            résidence national — comme le{" "}
            <Link href={`/${l}/guides/portugal-d7-d8-visa-guide`}>D7 ou D8</Link> du
            Portugal — vous permet de vivre dans ce pays ; c&apos;est une voie
            différente de la simple visite.
          </li>
        </ul>

        <h2>Nouveaux systèmes aux frontières : ce qui change et ce qui ne change pas</h2>
        <p>
          Le{" "}
          <a
            href="https://travel-europe.europa.eu/en/ees"
            target="_blank"
            rel="nofollow noopener"
          >
            système d&apos;entrée/sortie (EES)
          </a>{" "}
          de l&apos;UE remplace les tampons de passeport par un enregistrement
          numérique et suit vos jours automatiquement, et l&apos;autorisation de
          voyage en ligne{" "}
          <a
            href="https://travel-europe.europa.eu/en/etias"
            target="_blank"
            rel="nofollow noopener"
          >
            ETIAS
          </a>{" "}
          pour les visiteurs exemptés de visa est prévue. Les deux changent les
          formalités, pas la règle des 90/180 — et comme la frontière enregistre
          désormais les dates exactes, un dépassement involontaire est plus facile à
          repérer. Les dates de lancement ont déjà glissé : consultez le site officiel
          de l&apos;UE sur les voyages peu avant votre départ.
        </p>

        <h2>Que se passe-t-il en cas de dépassement</h2>
        <p>
          Selon le pays et la durée du dépassement : une amende, un renvoi, une
          interdiction d&apos;entrée pouvant durer des années, et une mention qui
          complique les futures demandes de visa. Il est bien moins coûteux de partir
          quelques jours plus tôt.
        </p>

        <h2>Conseils pour planifier</h2>
        <ul>
          <li>
            Tenez un simple journal de vos dates d&apos;entrée et de sortie, et
            utilisez le{" "}
            <a
              href="https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-visa-calculator_en"
              target="_blank"
              rel="nofollow noopener"
            >
              calculateur de court séjour
            </a>{" "}
            de l&apos;UE pour vérifier un projet avant de réserver.
          </li>
          <li>
            Le temps passé hors de Schengen — au Royaume-Uni, en Irlande, à Chypre et
            dans une grande partie des Balkans, par exemple — ne compte pas dans les
            90 jours, même si chacun de ces pays a sa propre limite.
          </li>
          <li>
            Envie de plus de 90 jours ? Regardez un titre de séjour ou un{" "}
            <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
              visa pour nomade numérique
            </Link>{" "}
            plutôt que de prolonger un séjour touristique.
          </li>
        </ul>
        <p>
          Pour les autres types d&apos;entrée — visa à l&apos;arrivée, e-visa et visa
          complet — voir{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            comment fonctionne l&apos;entrée sans visa
          </Link>
          . Dernière vérification : décembre 2026.
        </p>
      </>
    ),
  },
  "digital-nomad-visa-guide": {
    title: "Visas pour nomades numériques : comment ils fonctionnent et comment choisir sa base",
    excerpt:
      "Un visa de travail à distance vous permet de vivre légalement quelque part tout en gagnant votre vie depuis l'étranger. Voici ce qu'est vraiment un visa pour nomade numérique, ce qu'il faut vérifier avant de postuler, et comment choisir une ville à votre portée.",
    // NOTE: rows 10–12 skipped — this translation has no phrase for "best cities for digital nomads", "cost-of-living budget calculator", or "which nomad visas you can qualify for" in this guide.
    Body: ({ l }) => (
      <>
        <p>
          &laquo; Visa pour nomade numérique &raquo; est l&apos;un des termes de
          relocalisation les plus recherchés — et l&apos;un des plus mal compris.
          Ce n&apos;est ni une astuce ni un simple tampon de touriste. C&apos;est un
          titre de séjour bien précis qui vous permet de vivre légalement dans un
          pays tout en tirant vos revenus d&apos;employeurs ou de clients situés
          <em> en dehors</em> de ce pays. Voici la version honnête et pratique.
        </p>

        <h2>Ce qu&apos;est réellement un visa pour nomade numérique</h2>
        <p>
          Un visa de touriste vous permet de visiter ; il interdit généralement de
          travailler et vous limite à quelques mois. Un visa pour nomade numérique
          (parfois appelé visa de travail à distance ou visa de &laquo; travailleur
          indépendant &raquo;) est conçu pour les personnes dont le métier voyage
          avec elles : vous démontrez que vos revenus proviennent de l&apos;étranger
          et, en échange, vous obtenez le droit de séjourner — généralement de{" "}
          <strong>6 mois à 2 ans</strong>, souvent renouvelable. Des dizaines de
          pays en proposent désormais un, du Portugal, de l&apos;Espagne et de
          l&apos;Estonie aux Émirats arabes unis, à la Thaïlande et à plusieurs
          nations des Caraïbes.
        </p>

        <h2>Ce qu&apos;il faut vérifier avant de postuler</h2>
        <p>
          Le marketing parle toujours de plages ; la décision se joue toujours dans
          les détails. Cinq éléments déterminent si un visa nomade vous convient :
        </p>
        <ul>
          <li>
            <strong>Le seuil de revenus.</strong> Presque tous les programmes fixent
            un revenu mensuel minimum — souvent compris entre environ €2,500–€4,000,
            justifié par des fiches de paie ou des relevés bancaires récents. Les
            pays où la vie est plus chère placent la barre plus haut. Si ces
            relevés sont des PDF ou des photos,{" "}
            <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
              un outil comme OCRSnip les transforme en un tableur propre
            </a>{" "}
            pour votre dossier.
          </li>
          <li>
            <strong>La fiscalité.</strong> C&apos;est là que les gens se trompent. Un
            visa relève de l&apos;immigration, pas du droit fiscal. Rester au-delà
            d&apos;environ 183 jours fait souvent de vous un{" "}
            <em>résident fiscal</em>, même sur des revenus étrangers — même si
            certains pays offrent des taux forfaitaires ou des exonérations spéciales
            aux nouveaux arrivants. Modélisez l&apos;impôt avant de tomber amoureux
            de l&apos;endroit.
          </li>
          <li>
            <strong>Durée &amp; renouvellement.</strong> Un visa d&apos;un an non
            renouvelable n&apos;a rien à voir, comme projet de vie, avec un visa de
            deux ans menant à la résidence permanente. Vérifiez le parcours, pas
            seulement l&apos;entrée.
          </li>
          <li>
            <strong>La famille.</strong> La possibilité pour un conjoint et des
            enfants de vous rejoindre — et de travailler ou d&apos;étudier — varie
            énormément et change tout le calcul.
          </li>
          <li>
            <strong>L&apos;assurance santé.</strong> Presque tous exigent une
            couverture santé internationale privée pour toute la durée du séjour ;
            prévoyez-la dès le premier jour.
          </li>
        </ul>

        <h2>Choisissez ensuite une ville réellement à votre portée</h2>
        <p>
          Atteindre le seuil de revenus ne règle que la moitié de la question —
          l&apos;autre moitié, c&apos;est ce que ce revenu <em>permet d&apos;acheter</em>{" "}
          une fois sur place. Les mêmes €3,000 par mois offrent une vie confortable à{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisbonne</Link> ou à{" "}
          <Link href={`/${l}/cost-of-living/tallinn-ee`}>Tallinn</Link>, et une vie
          serrée à <Link href={`/${l}/cost-of-living/singapore-sg`}>Singapour</Link>{" "}
          ou à <Link href={`/${l}/cost-of-living/zurich-ch`}>Zurich</Link>. C&apos;est
          précisément à cela que sert ce site : consultez les{" "}
          <Link href={`/${l}/best/cheapest`}>villes les moins chères où vivre</Link>,
          parcourez le profil fiscal et de coûts d&apos;un pays sur l&apos;{" "}
          <Link href={`/${l}/countries`}>aperçu des pays</Link>, puis{" "}
          <Link href={`/${l}`}>comparez deux villes côte à côte</Link> pour voir le
          salaire réellement nécessaire dans chacune.
        </p>

        <h2>Une méthode simple pour établir une présélection</h2>
        <p>
          Procédez dans cet ordre : (1) listez les pays dont le visa nomade vous est
          réellement accessible au regard du revenu ; (2) écartez ceux dont le
          traitement fiscal des revenus étrangers est rédhibitoire ; (3) parmi ce qui
          reste, classez les villes selon leur coût de la vie rapporté à votre revenu ;
          (4) vérifiez les deux ou trois coûts qui comptent le plus pour vous — loyer,
          assurance santé et impôts — auprès d&apos;une source locale à jour. Le visa
          vous ouvre la porte ; c&apos;est le coût de la vie qui décide si vous
          resteriez.
        </p>

        <p>
          Une mise en garde honnête : les règles de visa et les seuils de revenus
          changent souvent, et rien ici ne constitue un conseil juridique ou en
          matière d&apos;immigration. Servez-vous-en pour présélectionner, puis
          confirmez chaque exigence sur le portail gouvernemental officiel du pays de
          destination avant de vous engager.
        </p>
      </>
    ),
  },
  "cost-of-living-index-explained": {
    title: "Ce que signifie vraiment un indice du coût de la vie de 100",
    excerpt:
      "Chaque site de comparaison brandit un chiffre d'« indice ». Voici ce qu'il mesure réellement, pourquoi la moyenne américaine sert de référence, et comment le lire sans se laisser tromper.",
    Body: ({ l }) => (
      <>
        <p>
          Si vous avez parcouru le moindre site sur l&apos;expatriation, vous avez
          vu une ville décrite par un seul chiffre — un indice de 62, ou de 154, ou
          de 100. Cela paraît précis, mais la plupart des gens n&apos;ont aucune
          idée de ce que ce chiffre compte réellement. Voici la version honnête.
        </p>
        <h2>La référence est un choix, pas une loi de la nature</h2>
        <p>
          Un indice du coût de la vie a besoin d&apos;un point de repère. Sur
          CostTrek, comme sur la plupart des outils anglophones, cette référence est{" "}
          <strong>la ville américaine moyenne, fixée à 100</strong>. Ainsi, une
          ville à 60 est environ 40 % moins chère qu&apos;une ville américaine
          typique ; une ville à 150 est environ 50 % plus chère. La référence
          pourrait tout aussi bien être Londres ou la moyenne mondiale — les
          chiffres changeraient, mais le <em>classement</em> entre les villes
          resterait le même.
        </p>
        <h2>Ce qui entre dans le chiffre</h2>
        <p>
          Un bon indice combine plusieurs paniers de dépenses, pas seulement le
          loyer : logement, alimentation et courses, transport, charges, santé et
          biens et services du quotidien. Le logement pèse généralement le plus,
          car c&apos;est le poste le plus important et le plus variable. C&apos;est
          pourquoi une ville peut sembler globalement &quot;bon marché&quot; alors
          qu&apos;une catégorie précise — le transport ou la santé, par exemple —
          est en réalité coûteuse.
        </p>
        <h2>Lisez le détail, pas seulement le titre</h2>
        <p>
          L&apos;indice unique est un point de départ, jamais la réponse. Deux
          villes affichant le même chiffre global peuvent être ressenties très
          différemment : l&apos;une avec un loyer bas et une alimentation chère,
          l&apos;autre l&apos;inverse. Ouvrez toujours le détail par catégorie et
          mettez-le en regard de la façon dont <em>vous</em> dépensez. Une banlieue
          dépendante de la voiture et un centre-ville bien desservi par les
          transports pèseront sur votre budget à des endroits très différents.
        </p>
        <h2>Les indices sont des estimations — traitez-les comme telles</h2>
        <p>
          Les prix bougent sans cesse, les devises fluctuent, et aucun jeu de
          données n&apos;est parfaitement à jour pour chaque ville. Servez-vous de
          l&apos;indice pour établir une présélection et comparer, puis vérifiez les
          deux ou trois coûts qui comptent le plus pour vous — en général le loyer
          et les impôts — auprès d&apos;une source locale et récente avant de vous
          engager.
        </p>
        <p>
          Prêt à le voir en action ?{" "}
          <Link href={`/${l}`}>Comparez deux villes</Link> ou parcourez les{" "}
          <Link href={`/${l}/best/cheapest`}>villes les moins chères de notre indice</Link>.
        </p>
      </>
    ),
  },
  "how-to-compare-cities-before-moving": {
    title: "Comment comparer deux villes avant de déménager (une checklist pratique)",
    excerpt:
      "Le loyer fait les gros titres, mais ce n'est que rarement ce qui fait le succès ou l'échec d'un déménagement. Une méthode pas à pas pour comparer deux villes au-delà du prix affiché.",
    Body: ({ l }) => (
      <>
        <p>
          Choisir entre deux villes commence généralement par le loyer et se
          termine dans le regret, car le loyer n&apos;est qu&apos;une ligne
          d&apos;un budget bien plus long. Voici une démarche qui rattrape ce que
          les gens oublient.
        </p>
        <h2>1. Partez du salaire net, pas du salaire brut</h2>
        <p>
          Un salaire plus élevé dans un pays fortement taxé peut vous laisser moins
          qu&apos;un salaire modeste dans un endroit peu imposé. Comparez le{" "}
          <strong>taux marginal supérieur de l&apos;impôt sur le revenu</strong> et
          les cotisations sociales de chaque pays, puis raisonnez en fonction de ce
          qui arrive réellement sur votre compte. Nos{" "}
          <Link href={`/${l}/countries`}>pages pays</Link> présentent les principaux
          chiffres fiscaux côte à côte.
        </p>
        <h2>2. Ancrez-vous sur un loyer réel, dans le quartier que vous choisiriez</h2>
        <p>
          Le loyer moyen d&apos;une ville masque d&apos;énormes écarts. Regardez un
          deux-pièces dans le <em>centre</em> par rapport à l&apos;<em>extérieur</em>{" "}
          du centre, et soyez honnête sur l&apos;endroit où vous vivriez vraiment.
          Vingt minutes de trajet supplémentaires peuvent réduire le loyer
          d&apos;un tiers.
        </p>
        <h2>3. Convertissez votre mode de vie, pas seulement votre loyer</h2>
        <p>
          Ajoutez les coûts qui reflètent votre routine : restaurants, abonnement de
          transport, salle de sport, charges, internet. Quelqu&apos;un qui cuisine
          chez lui et se déplace à vélo vivra une ville tout autrement que quelqu&apos;un
          qui mange dehors et conduit. Utilisez l&apos;outil d&apos;équivalence
          salariale sur n&apos;importe quelle{" "}
          <Link href={`/${l}`}>page de comparaison</Link> pour traduire votre revenu
          actuel en ce dont vous auriez besoin pour vivre de la même façon ailleurs.
        </p>
        <h2>4. Pesez les facteurs non financiers</h2>
        <p>
          La sécurité, la santé, la qualité de l&apos;air, le climat, le débit
          internet, la langue et l&apos;accès au visa n&apos;apparaissent pas dans
          un chiffre de loyer, mais façonnent le quotidien — et certains sont
          rédhibitoires. Une ville 30 % moins chère mais qui exige un visa que vous
          ne pouvez pas obtenir n&apos;est en réalité pas une option.
        </p>
        <h2>5. Vérifiez auprès des habitants</h2>
        <p>
          Les données réduisent le champ ; les gens le confirment. Une fois votre
          présélection de deux ou trois villes établie, trouvez un forum ou un ami
          sur place et posez les questions gênantes — cautions, frais cachés, à quel
          point il est vraiment difficile de trouver un appartement.
        </p>
        <p>
          Un bon point de départ :{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisbonne</Link>,{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlin</Link> ou{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Bangkok</Link> — puis
          alignez votre préférée face à votre ville actuelle.
        </p>
      </>
    ),
  },
  "salary-you-need-to-move-abroad": {
    title: "De quel salaire avez-vous réellement besoin pour vous expatrier ?",
    excerpt:
      "La réponse honnête est « ça dépend d'où » — mais il existe une méthode simple pour transformer votre revenu actuel en objectif pour n'importe où dans le monde.",
    Body: ({ l }) => (
      <>
        <p>
          &quot;Combien dois-je gagner là-bas ?&quot; est la question derrière chaque
          expatriation. La bonne nouvelle : vous pouvez y répondre en un seul calcul,
          en partant d&apos;un salaire que vous comprenez déjà — le vôtre.
        </p>
        <h2>La méthode de l&apos;équivalence</h2>
        <p>
          Pour conserver le même niveau de vie, multipliez votre salaire actuel par
          le rapport des deux indices de coût. Si votre ville a un indice de 100 et
          que la nouvelle ville est à 70, il vous faut environ{" "}
          <strong>70 % de votre salaire actuel</strong> pour vivre de la même façon.
          Si la nouvelle ville est à 150, il vous faut environ 50 % de plus. Chaque{" "}
          <Link href={`/${l}`}>page de comparaison</Link> le fait pour vous — saisissez
          votre salaire et lisez l&apos;équivalent.
        </p>
        <h2>Ajustez ensuite pour l&apos;impôt</h2>
        <p>
          L&apos;équivalence porte sur les <em>dépenses</em>, mais vous êtes payé en{" "}
          <em>brut</em>. Un pays avec un taux marginal supérieur de 45 % et de
          lourdes charges sociales exigera un brut plus élevé pour atteindre le même
          net qu&apos;un pays à taux forfaitaire de 10 %. Vérifiez les lignes
          fiscales des deux villes avant de traduire le chiffre en offre d&apos;emploi.
        </p>
        <h2>N&apos;oubliez pas les coûts ponctuels</h2>
        <p>
          Déménager, ce n&apos;est pas seulement un budget mensuel. Prévoyez les
          vols, une caution (souvent 1 à 3 mois de loyer), les frais de visa,
          l&apos;expédition ou le remplacement du mobilier, et une marge pour les
          semaines précédant le début de vos revenus. Règle empirique : ayez de trois
          à six mois de dépenses de la nouvelle ville de côté avant de partir. Pour
          transformer cet objectif en montant mensuel, un{" "}
          <a href="https://calclumen.com/" target="_blank" rel="nofollow noopener">
            calculateur d&apos;objectif d&apos;épargne
          </a>{" "}
          remonte à partir de la date à laquelle vous souhaitez partir.
        </p>
        <h2>Là où votre argent va le plus loin</h2>
        <p>
          Si l&apos;objectif est de maximiser votre pouvoir d&apos;achat, regardez
          les villes où le même dollar achète tout simplement plus — beaucoup se
          trouvent en Asie du Sud-Est, en Amérique latine et en Europe centrale.
          Notre{" "}
          <Link href={`/${l}/best/cheapest`}>liste des villes les moins chères</Link>{" "}
          et nos{" "}
          <Link href={`/${l}/best/nomad`}>meilleures villes pour nomades numériques</Link>{" "}
          sont un moyen rapide de les repérer.
        </p>
      </>
    ),
  },
  "cheapest-places-to-live-and-the-catch": {
    title: "Les endroits les moins chers du monde où vivre — et le piège",
    excerpt:
      "Un loyer au ras du sol, c'est réel, mais « pas cher » s'accompagne toujours de compromis. Ce qu'il faut regarder au-delà de l'étiquette quand un faible coût de la vie vous tente.",
    Body: ({ l }) => (
      <>
        <p>
          Il est tout à fait possible de bien vivre avec une fraction d&apos;un
          budget occidental. Mais les villes les moins chères de tout indice
          partagent quelques constantes qu&apos;il vaut la peine de comprendre avant
          d&apos;acheter un aller simple.
        </p>
        <h2>Pourquoi elles sont bon marché</h2>
        <p>
          Un faible coût de la vie reflète généralement des salaires locaux plus bas
          et une devise plus faible, pas un cadeau. C&apos;est formidable si votre
          revenu vient de l&apos;étranger — un emploi à distance ou une épargne — et
          bien moins si vous comptez gagner votre vie sur place. L&apos;arbitrage ne
          fonctionne que dans un sens.
        </p>
        <h2>Les compromis à vérifier</h2>
        <ul>
          <li>
            <strong>Santé</strong> — les systèmes publics peuvent être limités ;
            prévoyez une assurance privée.
          </li>
          <li>
            <strong>Qualité de l&apos;air &amp; infrastructures</strong> — certaines
            mégapoles à faible coût connaissent une pollution grave ou des services
            peu fiables.
          </li>
          <li>
            <strong>Visas</strong> — une ville bon marché où vous ne pouvez rester
            que 30 jours n&apos;est pas un foyer. Vérifiez les options de résidence
            et de visa nomade numérique.
          </li>
          <li>
            <strong>Banque &amp; logistique</strong> — transférer de l&apos;argent,
            obtenir une carte SIM, signer un bail peut être plus difficile que chez
            vous.
          </li>
        </ul>
        <h2>Comment bien utiliser une liste des « moins chères »</h2>
        <p>
          Voyez-la comme un générateur de présélection, pas comme un verdict. Prenez
          les premières de notre{" "}
          <Link href={`/${l}/best/cheapest`}>classement des villes les moins chères</Link>,
          puis ouvrez la page de chaque ville et lisez les sections qualité de vie et
          visa. Un endroit comme{" "}
          <Link href={`/${l}/cost-of-living/bishkek-kg`}>Bichkek</Link> est
          étonnamment abordable, avec un impôt forfaitaire de 10 % — mais vous
          voudrez peser les hivers, la santé et la connectivité face aux économies.
        </p>
        <p>
          La bonne réponse, c&apos;est la ville la moins chère qui respecte encore{" "}
          <em>vos</em> exigences non négociables — pas le chiffre le plus bas de la
          liste.
        </p>
      </>
    ),
  },
  "taxes-when-you-relocate": {
    title: "Les impôts quand on s'expatrie : impôt sur le revenu, TVA et ce qu'il vous reste",
    excerpt:
      "Deux villes peuvent avoir des loyers identiques et des salaires nets radicalement différents. Un tour d'horizon en langage clair des impôts qui déterminent ce que vous gardez réellement.",
    Body: ({ l }) => (
      <>
        <p>
          Le coût de la vie vous dit ce que coûtent les choses ; les impôts vous
          disent combien vous avez à dépenser au départ. Ignorez-les et une ville
          &quot;moins chère&quot; peut discrètement vous appauvrir.
        </p>
        <h2>Impôt sur le revenu : le taux supérieur n&apos;est que la moitié de l&apos;histoire</h2>
        <p>
          Les pays affichent un taux marginal supérieur — 10 % au Kirghizistan, 45 %
          en Allemagne, 0 % aux Émirats arabes unis. Mais la plupart des systèmes
          sont progressifs, si bien que vous ne payez le taux supérieur que sur le
          revenu au-dessus d&apos;un seuil, et beaucoup ajoutent des{" "}
          <strong>cotisations de sécurité sociale</strong> par-dessus, qui peuvent
          rivaliser avec l&apos;impôt affiché. Comparez à la fois la ligne
          d&apos;impôt sur le revenu et la ligne sociale sur nos{" "}
          <Link href={`/${l}/countries`}>pages pays</Link>.
        </p>
        <h2>TVA / taxe sur les ventes : les 5 à 25 % invisibles</h2>
        <p>
          Les taxes à la consommation sont intégrées aux prix, donc faciles à
          oublier — pourtant elles vont d&apos;environ 5 % à plus de 25 %. Un pays
          avec un faible impôt sur le revenu mais une TVA de plus de 20 % en récupère
          une partie à la caisse. Cela compte surtout pour ceux qui dépensent une
          grande part de leur revenu localement.
        </p>
        <h2>Résidence et la règle des 183 jours</h2>
        <p>
          La plupart des pays vous considèrent comme résident fiscal dès que vous y
          passez environ <strong>183 jours</strong> par an — moment à partir duquel
          votre revenu mondial peut devenir imposable localement. Si vous partagez
          votre temps entre plusieurs pays, c&apos;est le chiffre le plus important à
          comprendre, et celui qui mérite le plus un conseil professionnel.
        </p>
        <h2>Régimes spéciaux pour les nouveaux arrivants</h2>
        <p>
          Plusieurs pays courtisent les migrants qualifiés et les travailleurs à
          distance avec des dispositifs à fiscalité réduite — le Portugal,
          l&apos;Italie et d&apos;autres en ont proposé des versions. Ils peuvent
          changer radicalement le calcul, mais ils comportent des conditions et des
          dates d&apos;expiration. Vérifiez les règles en vigueur avant de vous en
          remettre à eux.
        </p>
        <h2>L&apos;essentiel</h2>
        <p>
          Avant de comparer les loyers, comparez le <em>net</em>. Mettez deux pays
          face à face — par exemple{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            le Portugal contre l&apos;Allemagne
          </Link>{" "}
          — et regardez ensemble l&apos;impôt sur le revenu, la TVA et le salaire net
          moyen. Et pour tout ce qui vous engage, parlez à un fiscaliste dans le pays
          de destination ; rien ici n&apos;est un conseil fiscal.
        </p>
      </>
    ),
  },
  "digital-nomad-visas-explained": {
    title: "Les visas nomade numérique expliqués : qui est éligible et comment ils fonctionnent",
    excerpt:
      "Une vague de pays délivre désormais des visas conçus pour les travailleurs à distance. Voici en quoi ils diffèrent d'un tampon touristique, les revenus qu'ils exigent, et leurs limites.",
    // NOTE: rows 13–16 skipped — this translation has no "Where to look right now" paragraph naming Portugal, Malaysia, Estonia or the UAE.
    Body: ({ l }) => (
      <>
        <p>
          Il y a dix ans, travailler à distance depuis l&apos;étranger signifiait
          vivre sous tampons touristiques en espérant que personne ne pose de
          questions. Aujourd&apos;hui, des dizaines de pays délivrent un{" "}
          <strong>visa nomade numérique</strong> spécialement conçu pour cela.
          C&apos;est une vraie avancée — mais plus restreinte que ne le suggère la
          communication.
        </p>
        <h2>En quoi ils diffèrent d&apos;un visa touristique</h2>
        <p>
          Un visa touristique vous autorise à visiter ; il ne vous autorise pas à
          travailler, même pour un employeur étranger, et vous limite généralement à
          30–90 jours. Un visa nomade permet explicitement le travail à distance pour
          des clients ou un employeur <em>hors</em> du pays, et court généralement sur
          un ou deux ans, avec possibilité de renouvellement. La contrepartie, c&apos;est
          la paperasse : justificatifs de revenus, assurance, casier judiciaire vierge
          et parfois des frais de dossier de plusieurs centaines.
        </p>
        <h2>La condition de revenu est le vrai filtre</h2>
        <p>
          Presque chaque dispositif fixe un revenu mensuel minimum, et c&apos;est la
          condition sur laquelle butent la plupart des gens. Fourchettes
          approximatives que vous verrez :
        </p>
        <ul>
          <li>
            <strong>Seuil bas</strong> — certaines régions d&apos;Asie du Sud-Est,
            d&apos;Amérique latine et d&apos;Europe centrale demandent souvent environ
            1 000 à 2 500 EUR par mois.
          </li>
          <li>
            <strong>Seuil élevé</strong> — les destinations plus riches et plus
            chères peuvent exiger 3 500 EUR ou plus, parfois le double pour un couple.
          </li>
          <li>
            <strong>Justificatifs</strong> — attendez-vous à présenter plusieurs mois
            de relevés bancaires ou de contrats, pas seulement une fiche de paie.
          </li>
        </ul>
        <h2>Visa, titre de séjour ou voie vers la citoyenneté ?</h2>
        <p>
          Ne confondez pas un visa nomade avec une résidence permanente. La plupart
          sont temporaires et ne comptent <em>pas</em> pour la citoyenneté, même si
          quelques-uns se transforment en titres de séjour plus longs si vous restez
          et payez des impôts. Lisez les petites lignes sur les renouvellements et sur
          la prise en compte du temps passé avant de bâtir des projets à long terme
          dessus.
        </p>
        <h2>Le piège fiscal que personne n&apos;affiche</h2>
        <p>
          Un visa est une autorisation de rester ; ce n&apos;est pas la promesse de ne
          pas être imposé. Franchissez le seuil de résidence local — souvent autour de
          183 jours — et votre revenu mondial peut y devenir imposable. Certains
          dispositifs nomades prévoient une exonération, beaucoup non. Vérifiez le
          traitement fiscal auprès d&apos;un professionnel dans la destination avant de
          vous engager.
        </p>
        <p>
          Pour voir quels endroits conviennent au travail à distance, commencez par nos{" "}
          <Link href={`/${l}/best/nomad`}>meilleures villes pour nomades numériques</Link>,
          puis vérifiez les lignes fiscales et de coût sur les{" "}
          <Link href={`/${l}/countries`}>pages pays</Link> concernées.
        </p>
      </>
    ),
  },
  "health-insurance-for-expats": {
    title: "L'assurance santé quand on s'expatrie : public, privé ou les deux",
    excerpt:
      "Le système qui vous couvre chez vous vous suit rarement au-delà d'une frontière. Un regard pratique sur les régimes publics, la couverture privée et pourquoi les nomades ont besoin de quelque chose en plus.",
    Body: ({ l }) => (
      <>
        <p>
          La couverture santé est le poste que les gens budgétisent en dernier et
          regrettent en premier. Dès que vous partez, le système de votre pays
          d&apos;origine cesse généralement de payer, et ce qui le remplace dépend
          entièrement de la façon dont vous arrivez et du temps que vous restez.
        </p>
        <h2>Les systèmes publics : bons, mais pas automatiques</h2>
        <p>
          Beaucoup de pays disposent d&apos;une excellente santé publique — mais
          l&apos;accès est lié à la résidence et, en général, aux cotisations.
          Installez-vous dans un endroit comme{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlin</Link> avec un visa de
          travail et vous rejoindrez généralement le système obligatoire via des
          cotisations sur salaire. Arrivez en nomade ou en jeune retraité sans emploi
          local et vous pourriez en être exclu pendant des mois, voire entièrement,
          jusqu&apos;à ce que vous y ayez droit.
        </p>
        <h2>La couverture privée comble le vide</h2>
        <p>
          L&apos;assurance santé privée achète rapidité et choix — et, pour les
          nouveaux arrivants, elle <em>est</em> souvent la seule option jusqu&apos;à
          l&apos;obtention de la résidence. Dans certains pays, une preuve de
          couverture privée est une condition du visa. Elle compte aussi là où le
          niveau public est limité : dans une ville comme{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Bangkok</Link>, la plupart
          des expatriés s&apos;appuient sur les hôpitaux et les assurances privés
          plutôt que sur le système public.
        </p>
        <h2>Pourquoi les nomades ont besoin d&apos;une couverture internationale</h2>
        <p>
          Une police locale s&apos;arrête à la frontière. Si vous déménagez tous les
          quelques mois, un{" "}
          <strong>plan santé mondial ou international</strong> qui vous suit d&apos;un
          pays à l&apos;autre — et couvre un retour au pays — a généralement plus de
          sens que d&apos;empiler des polices locales. L&apos;assurance voyage n&apos;est
          pas la même chose ; elle est faite pour les courts séjours et les urgences,
          pas pour des soins continus.
        </p>
        <h2>Ce qu&apos;il faut vérifier avant d&apos;acheter</h2>
        <ul>
          <li>
            <strong>Portée géographique</strong> — votre pays d&apos;origine est-il
            inclus ? Beaucoup de plans moins chers l&apos;excluent, ou excluent les
            États-Unis.
          </li>
          <li>
            <strong>Conditions préexistantes</strong> — la raison la plus fréquente de
            refus d&apos;une demande d&apos;indemnisation. Déclarez tout.
          </li>
          <li>
            <strong>Hospitalisation vs soins ambulatoires</strong> — les plans bon
            marché ne couvrent souvent que les séjours à l&apos;hôpital, pas les
            consultations courantes.
          </li>
          <li>
            <strong>Renouvellement et limites d&apos;âge</strong> — pouvez-vous
            conserver la police en vieillissant, et la prime fait-elle un bond ?
          </li>
        </ul>
        <p>
          Rien de tout cela n&apos;est un conseil médical ou d&apos;assurance — la
          couverture et l&apos;éligibilité varient selon la nationalité et le visa,
          alors confirmez les détails avec un courtier agréé avant de vous fier à un
          plan.
        </p>
      </>
    ),
  },
  "budgeting-a-move-abroad-with-family": {
    title: "Budgéter une expatriation en famille : les coûts qui s'accumulent",
    excerpt:
      "Déménager seul, c'est une valise et une caution. Déménager en famille multiplie les coûts ponctuels et ajoute écoles, logement plus grand et une marge bien plus importante.",
    Body: ({ l }) => (
      <>
        <p>
          Une personne seule peut s&apos;expatrier avec trois fois rien et improviser
          le reste. Une famille, non. Les coûts ne se contentent pas d&apos;augmenter
          avec le nombre de têtes — de toutes nouvelles catégories apparaissent, et la
          marge nécessaire grandit plus vite que vous ne l&apos;imagineriez.
        </p>
        <h2>Les coûts ponctuels, multipliés</h2>
        <p>
          Vols, expédition, cautions et frais de visa se comptent tous par personne.
          Ajoutez les frais d&apos;inscription scolaire, le mobilier neuf pour un plus
          grand logement, et le coût du remplacement de tout ce que vous n&apos;avez pas
          pu emporter. Il est courant qu&apos;un déménagement familial coûte plusieurs
          fois le prix d&apos;un déménagement en solo avant même que le premier mois de
          loyer ne soit dû. Déménager avec un animal ajoute sa propre ligne aussi —
          vaccinations, paperasse et transport au départ, puis un entretien qu&apos;il
          est facile de sous-estimer ;{" "}
          <a href="https://pawdget.com/" target="_blank" rel="nofollow noopener">
            Pawdget détaille ce que coûte réellement un chien
          </a>{" "}
          selon la race et l&apos;État américain.
        </p>
        <h2>Les écoles sont le facteur décisif</h2>
        <p>
          L&apos;éducation peut discrètement devenir votre plus gros poste. Les écoles
          publiques peuvent être gratuites mais enseignées dans la langue locale ; les
          écoles internationales résolvent ce problème mais peuvent coûter autant qu&apos;un
          loyer — par enfant. Vos options se résument généralement à :
        </p>
        <ul>
          <li>
            <strong>Public local</strong> — le moins cher, le meilleur pour
            l&apos;intégration, le plus difficile au début en cas de barrière de la
            langue.
          </li>
          <li>
            <strong>Bilingue ou privé local</strong> — une voie intermédiaire, au prix
            et à la disponibilité variables.
          </li>
          <li>
            <strong>International</strong> — programme familier et enseignement en
            anglais, mais prévoyez des milliers par enfant et par an.
          </li>
        </ul>
        <h2>Un logement plus grand change toute l&apos;équation</h2>
        <p>
          Une famille a besoin de chambres, et le passage d&apos;un deux-pièces à un
          quatre-pièces est rarement linéaire — les appartements familiaux dans les bons
          secteurs scolaires se paient à prix fort. Quand vous comparez des villes,
          chiffrez le logement que vous loueriez vraiment, pas la moyenne. Un moyen
          rapide de vérifier les chiffres, ce sont nos{" "}
          <Link href={`/${l}/calculators`}>calculateurs</Link>, et si vous hésitez entre
          acheter et louer, le{" "}
          <Link href={`/${l}/calculators/mortgage-calculator`}>
            calculateur de prêt immobilier
          </Link>{" "}
          transforme un prix en mensualité.
        </p>
        <h2>Constituez une marge plus grande que vous ne le pensez</h2>
        <p>
          Avec des personnes à charge, &quot;on verra bien en chemin&quot; n&apos;est
          pas un plan. Visez six mois de coût de la vie de la destination épargnés avant
          de partir, et testez cette marge face à un début d&apos;emploi retardé ou à une
          fluctuation de change. Étirer cette marge est plus facile dans une ville
          réellement abordable — notre{" "}
          <Link href={`/${l}/best/cheapest`}>liste des villes les moins chères</Link> est
          un bon endroit pour en trouver une qui respecte encore les exigences non
          négociables de votre famille.
        </p>
      </>
    ),
  },
  "renting-an-apartment-abroad": {
    title: "Louer un appartement à l'étranger : cautions, contrats et éviter les arnaques",
    excerpt:
      "Le marché locatif est là où les nouveaux arrivants perdent le plus d'argent et de sommeil. À quoi s'attendre côté cautions, agents et contrats — et comment repérer une arnaque tôt.",
    Body: ({ l }) => (
      <>
        <p>
          Trouver un logement est le premier vrai test d&apos;une nouvelle ville, et
          c&apos;est là que les arnaqueurs font leur meilleur travail — parce que vous
          êtes pressé, peu familier des usages locaux et souvent en recherche avant même
          d&apos;arriver. Un peu de méthode protège votre argent et vos nerfs.
        </p>
        <h2>Cautions et argent à avancer</h2>
        <p>
          Attendez-vous à devoir avancer beaucoup d&apos;un coup : généralement une à
          trois mensualités de caution plus le premier mois de loyer, et parfois des
          frais d&apos;agence en plus. Sur des marchés tendus comme{" "}
          <Link href={`/${l}/cost-of-living/amsterdam-nl`}>Amsterdam</Link>, les
          propriétaires peuvent demander encore plus aux locataires sans historique
          local. Sachez comment les cautions sont protégées localement, et obtenez
          toujours un reçu signé indiquant le montant et les conditions de restitution.
        </p>
        <h2>Lisez le contrat avant de signer quoi que ce soit</h2>
        <p>
          Le droit locatif varie énormément. Vérifiez le préavis, qui paie les
          réparations et les charges, si les hausses de loyer sont plafonnées, et ce qui
          compte comme &quot;usure normale&quot; à votre départ. Si le contrat est
          uniquement dans la langue locale, faites-le traduire — signer un document que
          vous ne pouvez pas lire, c&apos;est ainsi que naissent les litiges. Si ce
          n&apos;est qu&apos;une photo ou un PDF, un outil comme{" "}
          <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
            OCRSnip le transforme en texte
          </a>{" "}
          que vous pouvez coller dans un traducteur au préalable.
        </p>
        <h2>Les frais d&apos;agence et leur fonctionnement</h2>
        <p>
          Dans certains pays, le propriétaire paie l&apos;agent ; dans d&apos;autres,
          c&apos;est le locataire, parfois un mois entier de loyer. Ni l&apos;un ni
          l&apos;autre n&apos;est une arnaque en soi — le piège, c&apos;est de ne pas
          savoir ce qui s&apos;applique avant la visite. Demandez d&apos;emblée qui paie
          les frais et ce qu&apos;ils couvrent exactement.
        </p>
        <h2>Repérer une arnaque locative</h2>
        <ul>
          <li>
            <strong>Le prix est trop beau</strong> — un appartement central bien en
            dessous du prix du marché dans une ville comme{" "}
            <Link href={`/${l}/cost-of-living/london-uk`}>Londres</Link> est un appât, pas
            de la chance.
          </li>
          <li>
            <strong>Vous ne pouvez pas le visiter</strong> — le &quot;propriétaire&quot;
            est à l&apos;étranger et a besoin d&apos;une caution pour le réserver. Ne payez
            jamais pour un logement que vous n&apos;avez pas vu, en personne ou via un
            contact de confiance.
          </li>
          <li>
            <strong>Pression et virements bancaires</strong> — l&apos;urgence associée à
            un moyen de paiement irréversible est la combinaison classique. Ralentissez.
          </li>
          <li>
            <strong>Aucun contrat écrit</strong> — s&apos;ils rechignent à mettre les
            conditions par écrit, passez votre chemin.
          </li>
        </ul>
        <p>
          Dès que possible, sécurisez d&apos;abord un logement de courte durée et ne
          signez un bail long qu&apos;après avoir visité le logement et rencontré le
          propriétaire. Les quinze jours supplémentaires en location coûtent moins cher
          qu&apos;une caution que vous ne récupérez jamais.
        </p>
      </>
    ),
  },
  "tax-breaks-for-new-residents": {
    title: "Avantages fiscaux pour nouveaux résidents : comment fonctionnent vraiment les régimes spéciaux",
    excerpt:
      "Plusieurs pays attirent les migrants qualifiés avec des dispositifs à fiscalité réduite. Ils peuvent transformer le calcul — mais s'accompagnent de conditions, d'échéances et d'une durée de vie limitée.",
    Body: ({ l }) => (
      <>
        <p>
          Pour attirer les talents et les revenus à distance, un certain nombre de pays
          offrent aux nouveaux arrivants une réduction d&apos;impôt temporaire — parfois
          spectaculaire. Ces régimes spéciaux peuvent faire basculer une décision
          d&apos;expatriation, mais ils sont aussi largement mal compris, et les règles
          changent souvent.
        </p>
        <h2>Ce que font réellement ces régimes</h2>
        <p>
          La plupart fonctionnent en exonérant ou en réduisant une partie de votre revenu
          pendant un nombre d&apos;années fixe. Le Portugal a mené un dispositif bien connu
          pour les nouveaux résidents ; l&apos;Italie a proposé d&apos;importantes
          exonérations de revenu aux personnes qui y transfèrent leur résidence fiscale ;
          d&apos;autres accordent des taux forfaitaires ou des exclusions sur les revenus
          étrangers. Le fil conducteur : une fenêtre limitée de traitement favorable pour
          vous faire franchir la porte.
        </p>
        <h2>Les conditions sont strictes</h2>
        <p>
          Une réduction à laquelle vous n&apos;êtes pas éligible ne vaut rien, alors lisez
          d&apos;abord les règles d&apos;éligibilité. Contreparties typiques :
        </p>
        <ul>
          <li>
            <strong>Vous devez être réellement nouveau</strong> — généralement pas
            résident fiscal sur place au cours des 5 à 10 années précédentes.
          </li>
          <li>
            <strong>La profession ou le type de revenu compte</strong> — certains
            dispositifs ne couvrent que certains emplois qualifiés, les pensions ou les
            revenus de source étrangère.
          </li>
          <li>
            <strong>Vous devez vous enregistrer à temps</strong> — manquez la fenêtre de
            candidature après votre installation et vous risquez de perdre entièrement
            l&apos;avantage.
          </li>
          <li>
            <strong>Cela expire</strong> — ces régimes sont temporaires, souvent 5 à 10
            ans, après quoi les taux normaux s&apos;appliquent.
          </li>
        </ul>
        <h2>Les réserves que personne ne met dans la brochure</h2>
        <p>
          Les gouvernements modifient ou suppriment ces dispositifs avec peu de préavis,
          et un régime généreux aujourd&apos;hui peut avoir disparu avant votre arrivée.
          Il peut aussi y avoir un revers chez vous : votre pays précédent peut continuer
          à vous imposer, ou une taxe de sortie peut s&apos;appliquer à votre départ. Et un
          taux affiché faible n&apos;aide en rien si le coût de la vie engloutit
          l&apos;économie réalisée.
        </p>
        <h2>Comment les intégrer à une décision</h2>
        <p>
          Voyez un régime spécial comme un bonus, pas comme l&apos;argument central d&apos;un
          déménagement. Comparez d&apos;abord les fondamentaux — mettez deux pays côte à
          côte, par exemple{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            le Portugal contre l&apos;Allemagne
          </Link>{" "}
          — et parcourez les principales lignes fiscales sur nos{" "}
          <Link href={`/${l}/countries`}>pages pays</Link>. Ensuite, comme ces règles sont
          techniques et changent fréquemment, confirmez les conditions en vigueur avec un
          fiscaliste dans la destination. Rien ici n&apos;est un conseil fiscal.
        </p>
      </>
    ),
  },
};

export default fr;
