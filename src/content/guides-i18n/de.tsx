import Link from "next/link";
import type { GuideContent } from "@/content/guides";

const de: Record<string, GuideContent> = {
  "portugal-d7-d8-visa-guide": {
    title:
      "Portugal D7- und D8-Visum: Einkommensregeln, Unterlagen und ob die Lebenshaltungskosten passen",
    excerpt:
      "Portugal hat zwei Aufenthaltsvisa für Menschen, die nicht für einen portugiesischen Arbeitgeber arbeiten: das D7 (passives Einkommen) und das D8 (Remote-Arbeit). So unterscheiden sie sich, wie die Einkommensgrenze berechnet wird, was Sie einreichen müssen und wie Sie prüfen, ob Lissabon oder Porto zu Ihrem Budget passt.",
    Body: ({ l }) => (
      <>
        <p>
          Portugal gehört zu den meistgesuchten europäischen Standorten für
          Menschen, die online arbeiten oder von Erspartem und Rente leben — und
          die beiden relevanten Aufenthaltsvisa werden leicht verwechselt. Dieser
          Leitfaden erklärt den Unterschied, wie die Einkommensgrenze wirklich
          funktioniert (ohne eine Zahl, die nächstes Frühjahr schon veraltet ist),
          was Sie einreichen müssen und wie Sie prüfen, ob die Lebenshaltungskosten
          zu Ihrem Einkommen passen. Es sind allgemeine Informationen, keine
          Rechtsberatung.
        </p>

        <h2>D7 oder D8: welches ist Ihres?</h2>
        <ul>
          <li>
            <strong>D7 — passives Einkommen.</strong> Für Menschen, deren Geld
            nicht aus einer Stelle in Portugal stammt: Rente, Mieteinnahmen,
            Dividenden oder andere Kapitalerträge. Ein portugiesischer Arbeitgeber
            ist nicht nötig. Beliebt bei Rentnern und Frühruheständlern.
          </li>
          <li>
            <strong>D8 — Remote-Arbeit (das &quot;Digital-Nomad&quot;-Visum).</strong>{" "}
            Für Menschen, die aus der Ferne für Arbeitgeber oder Kunden außerhalb
            Portugals arbeiten, als Angestellte oder Freiberufler. Es beruht auf dem
            Nachweis eines stabilen Gehalts oder unterzeichneter Verträge.
          </li>
        </ul>
        <p>
          Beide führen zu einem <strong>Aufenthaltstitel</strong> — der erste gilt
          in der Regel etwa zwei Jahre und kann verlängert werden —, nicht zu einem
          kurzen Besuch. Wenn Sie nur ein paar Wochen oder Monate als Besucher in
          Portugal verbringen möchten, brauchen Sie keines von beiden; lesen Sie
          dazu unseren Leitfaden zur{" "}
          <Link href={`/${l}/guides/schengen-90-180-rule-explained`}>
            Schengen-90/180-Regel
          </Link>
          .
        </p>

        <h2>Wie die Einkommensgrenze funktioniert</h2>
        <p>
          Keines der Visa ist an einen fest eingemeißelten Euro-Betrag gebunden.
          Beide orientieren sich am <strong>nationalen Mindestlohn Portugals</strong>,
          den die Regierung jedes Jahr anpasst — genau deshalb weichen
          die Zahlen in Artikeln aus verschiedenen Jahren voneinander ab.
        </p>
        <ul>
          <li>
            <strong>D7:</strong> grob ein Mindestlohn pro Monat für den
            Hauptantragsteller, zuzüglich eines Zusatzbetrags für jedes
            mitreisende Familienmitglied.
          </li>
          <li>
            <strong>D8:</strong> das Vierfache des Mindestlohns pro Monat, belegt
            über die letzten Monate (Konsulate verlangen meist etwa drei).
          </li>
        </ul>
        <p>
          Bei einem Mindestlohn von 920 € im Monat 2026 ergibt diese Formel etwa
          920 € für das D7 und etwa 3.680 € für das D8. Verstehen Sie das als{" "}
          <em>Beispiel für die Formel</em>, nicht als Zahl, an der Sie Ihre Planung
          ausrichten: Prüfen Sie den aktuellen Mindestlohn und die Fassung der
          Regeln, die das Konsulat anwendet, bei dem Sie den Antrag stellen, denn
          Konsulate unterscheiden sich bei den Erwartungen an Ersparnisse und bei
          der Zahl der Monate, für die Sie Einkommen nachweisen müssen.
        </p>

        <h2>Was Sie in der Regel brauchen</h2>
        <ul>
          <li>Einen gültigen Reisepass und das Visumantragsformular.</li>
          <li>
            Einkommensnachweise — Rentenbescheide, Mietverträge, ein Schreiben des
            Arbeitgebers oder Kundenverträge, dazu aktuelle Kontoauszüge.
          </li>
          <li>Eine portugiesische Steuernummer (NIF) und ein portugiesisches Bankkonto.</li>
          <li>Nachweis einer Unterkunft — ein Mietvertrag oder Ähnliches.</li>
          <li>Eine in Portugal gültige Krankenversicherung.</li>
          <li>Ein Führungszeugnis aus Ihrem Heimatland.</li>
          <li>Ein finanzielles Polster (Konsulate wollen meist eines sehen).</li>
        </ul>
        <p>
          Ausländische Dokumente brauchen oft eine <strong>Apostille</strong> und
          eine beglaubigte Übersetzung. Das dauert am längsten, beginnen Sie also
          zuerst damit.
        </p>

        <h2>Der Ablauf in drei Schritten</h2>
        <ul>
          <li>
            <strong>1. Visum beantragen</strong> beim portugiesischen Konsulat
            (oder dessen Visazentrum) in Ihrem Wohnsitzland. Sie erhalten damit ein
            Zeitfenster von einigen Monaten, um nach Portugal einzureisen.
          </li>
          <li>
            <strong>2. Nach Portugal einreisen und Ihren Termin für den
            Aufenthaltstitel buchen</strong> bei der AIMA, der Einwanderungsbehörde.
          </li>
          <li>
            <strong>3. Verlängern</strong>, wenn der erste Titel ausläuft.
            Langfristige Optionen wie der unbefristete Aufenthalt folgen später und
            haben eigene Bedingungen.
          </li>
        </ul>

        <h2>Steuern: Verlassen Sie sich nicht auf den alten Deal</h2>
        <p>
          Portugals bekannte Steuerregelung für &quot;nicht gewöhnlich
          Ansässige&quot; ist für neue Antragsteller geschlossen und durch ein
          engeres Modell für bestimmte Berufe ersetzt worden. Als Faustregel gilt:
          Wer sich mehr als 183 Tage im Jahr dort aufhält, wird in Portugal
          steuerlich ansässig und auf sein weltweites Einkommen besteuert. Sprechen
          Sie vor dem Umzug mit einem Steuerberater. Die nationalen Sätze, die wir
          erfassen, sehen Sie auf der{" "}
          <Link href={`/${l}/country/portugal`}>Länderseite Portugal</Link>.
        </p>

        <h2>Passen die Lebenshaltungskosten?</h2>
        <p>
          Eine Einkommensgrenze für das Visum sagt Ihnen, was Portugal akzeptiert,
          nicht, was Sie brauchen. Die Miete ist der größte Unterschied: Unsere
          Schätzung für eine Einzimmerwohnung liegt bei etwa 1.300 $ im Monat in{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lissabon</Link> und bei
          etwa 1.050 $ in{" "}
          <Link href={`/${l}/cost-of-living/porto-pt`}>Porto</Link> (das sind
          Schätzungen für eine Wohnung im Stadtzentrum, keine Angebote). Geben Sie
          Ihr eigenes Einkommen in den Vergleich{" "}
          <Link href={`/${l}/compare/lisbon-pt-vs-porto-pt`}>Lissabon vs. Porto</Link>{" "}
          ein, um zu sehen, welches Gehalt Sie bräuchten, um Ihren Lebensstil zu
          halten, und lesen Sie{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            wie viel Gehalt Sie für einen Umzug ins Ausland brauchen
          </Link>{" "}
          für die Methode.
        </p>

        <h2>Prüfen Sie die offiziellen Quellen</h2>
        <p>
          Anforderungen und Gebühren ändern sich, und die Folgen eines abgelehnten
          Antrags sind real. Bestätigen Sie die aktuellen Regeln bei der{" "}
          <a href="https://aima.gov.pt" target="_blank" rel="nofollow noopener">
            AIMA
          </a>{" "}
          und beim portugiesischen Konsulat, das für Ihr Land zuständig ist, bevor
          Sie Übersetzungen bezahlen oder Flüge buchen. Zuletzt geprüft im Dezember
          2026.
        </p>
        <p>
          Sie vergleichen andere Länder? Lesen Sie{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            Digital-Nomad-Visa erklärt
          </Link>{" "}
          und{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            wie die visumfreie Einreise funktioniert
          </Link>
          .
        </p>
      </>
    ),
  },
  "schengen-90-180-rule-explained": {
    title:
      "Die Schengen-90/180-Regel: wie viele Tage Sie bleiben dürfen und wie Sie sie zählen",
    excerpt:
      "Visumfrei in Europa heißt nicht unbegrenzt. So funktioniert die 90-Tage-in-180-Regel, ein durchgerechnetes Beispiel für das Zählen der Tage, was das neue Ein-/Ausreisesystem ändert und was bei einem Überschreiten passiert.",
    Body: ({ l }) => (
      <>
        <p>
          &quot;Ich darf 90 Tage in Europa bleiben&quot; stimmt für Millionen
          Reisende und überrascht trotzdem jedes Jahr Tausende — denn die Regel
          gilt nicht für 90 Tage pro Reise, pro Land oder pro Kalenderhalbjahr.
          Dieser Leitfaden zeigt genau, wie die Zählung funktioniert, mit einem
          Beispiel zum Nachrechnen. Es sind allgemeine Informationen, keine
          Rechtsberatung.
        </p>

        <h2>Die Regel in einem Satz</h2>
        <p>
          Wenn Sie für einen Kurzaufenthalt kein Visum brauchen, dürfen Sie sich
          bis zu <strong>90 Tage in einem beliebigen rollierenden
          180-Tage-Zeitraum</strong> im Schengen-Raum aufhalten. Der Raum zählt als
          einer: Tage in Frankreich, Italien und Griechenland gehen in dieselbe
          Summe ein, und der Wechsel ins nächste Land setzt nichts zurück.
        </p>
        <p>
          Stand 2026 hat der Schengen-Raum 29 Länder — die meisten EU-Staaten plus
          Island, Liechtenstein, Norwegen und die Schweiz. Irland und Zypern gehören
          zur EU, aber <em>nicht</em> zu Schengen, und das Vereinigte Königreich
          gehört zu keinem von beiden.
        </p>

        <h2>Es ist ein rollierendes Fenster, kein Kalender</h2>
        <p>
          Blicken Sie an jedem beliebigen Tag 180 Tage zurück (diesen Tag
          eingeschlossen) und zählen Sie die Tage, die Sie im Raum verbracht haben.
          Liegt die Summe über 90, überschreiten Sie die erlaubte Dauer. Ein- und
          Ausreisetag zählen jeweils als volle Tage.
        </p>
        <p>
          <strong>Durchgerechnetes Beispiel.</strong> Sie reisen am 1. März ein und
          am 29. April aus: 60 Tage verbraucht. Am 15. Juni kommen Sie zurück. Wenn
          Sie von da aus 180 Tage zurückblicken, liegen diese 60 Tage noch im
          Fenster, Sie haben also noch 30 Tage — Sie müssen bis zum 14. Juli
          ausreisen. Am 14. Juli enthält das Fenster 60 + 30 = 90 Tage, genau das
          Limit. Ihre Tage im März und April fallen erst etwa sechs Monate nach
          ihrem Verbrauch aus dem Fenster.
        </p>

        <h2>Für wen sie gilt</h2>
        <ul>
          <li>
            <strong>Visumbefreite Reisende</strong> — zum Beispiel Staatsbürger der
            USA, des Vereinigten Königreichs, Kanadas und Australiens sowie vieler
            anderer Länder — dürfen ohne Visum bis zu 90/180 bleiben.
          </li>
          <li>
            <strong>Personen mit einem Schengen-Kurzzeitvisum</strong> unterliegen
            derselben 90/180-Höchstdauer.
          </li>
          <li>
            <strong>Sie gilt nicht für langfristige Aufenthaltstitel.</strong> Ein
            nationales Aufenthaltsvisum — etwa Portugals{" "}
            <Link href={`/${l}/guides/portugal-d7-d8-visa-guide`}>D7 oder D8</Link> —
            erlaubt Ihnen, in diesem Land zu leben; das ist ein anderer Weg als ein
            Besuch.
          </li>
        </ul>

        <h2>Neue Grenzsysteme: was sich ändert und was nicht</h2>
        <p>
          Das{" "}
          <a
            href="https://travel-europe.europa.eu/en/ees"
            target="_blank"
            rel="nofollow noopener"
          >
            Ein-/Ausreisesystem (EES)
          </a>{" "}
          der EU ersetzt Passstempel durch einen digitalen Eintrag und erfasst Ihre
          Tage automatisch, und die Online-Reisegenehmigung{" "}
          <a
            href="https://travel-europe.europa.eu/en/etias"
            target="_blank"
            rel="nofollow noopener"
          >
            ETIAS
          </a>{" "}
          für visumfreie Besucher ist geplant. Beide ändern den Papierkram, nicht
          die 90/180-Regel — und weil die Grenze nun genaue Daten erfasst, fällt
          ein versehentliches Überschreiten leichter auf. Starttermine wurden schon
          verschoben, prüfen Sie daher kurz vor der Reise die offizielle
          EU-Reiseseite.
        </p>

        <h2>Was bei einem Überschreiten passiert</h2>
        <p>
          Je nach Land und Dauer des Überschreitens: eine Geldbuße, die
          Abschiebung, ein Einreiseverbot, das Jahre dauern kann, und ein Vermerk,
          der künftige Visumanträge erschwert. Es ist weit billiger, ein paar Tage
          früher auszureisen.
        </p>

        <h2>Tipps zur Planung</h2>
        <ul>
          <li>
            Führen Sie ein einfaches Protokoll Ihrer Ein- und Ausreisedaten und
            prüfen Sie einen Plan vor der Buchung mit dem{" "}
            <a
              href="https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-visa-calculator_en"
              target="_blank"
              rel="nofollow noopener"
            >
              Kurzaufenthaltsrechner
            </a>{" "}
            der EU.
          </li>
          <li>
            Zeit außerhalb von Schengen — zum Beispiel im Vereinigten Königreich, in
            Irland, auf Zypern und in weiten Teilen des Balkans — zählt nicht zu den
            90 Tagen, doch jedes dieser Länder hat seine eigene Höchstdauer.
          </li>
          <li>
            Mehr als 90 Tage gewünscht? Schauen Sie sich ein Aufenthalts- oder{" "}
            <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
              Digital-Nomad-Visum
            </Link>{" "}
            an, statt einen Touristenaufenthalt zu dehnen.
          </li>
        </ul>
        <p>
          Zu den anderen Einreiseformen — Visum bei Einreise, E-Visum und volles
          Visum — lesen Sie{" "}
          <Link href={`/${l}/guides/visa-free-travel-explained`}>
            wie die visumfreie Einreise funktioniert
          </Link>
          . Zuletzt geprüft im Dezember 2026.
        </p>
      </>
    ),
  },
  "visa-free-travel-explained": {
    title:
      "Visumfreies Reisen, Visum bei Einreise und E-Visa: wie die Einreise wirklich funktioniert",
    excerpt:
      "Bevor Sie die Kosten zweier Städte vergleichen, prüfen Sie, ob Sie überhaupt einreisen dürfen. So funktioniert die Einreise für Kurzaufenthalte — visumfrei, Visum bei Einreise, E-Visum oder volles Visum — und das eine Detail, über das die meisten stolpern.",
    Body: ({ l }) => (
      <>
        <p>
          Eine Stadt kann auf dem Papier perfekt sein und bleibt doch
          unerreichbar, wenn die Grenze Nein sagt. Die Einreiseregeln hängen von
          zwei Dingen ab — <strong>Ihrem Reisepass</strong> und{" "}
          <strong>Ihrem Reiseziel</strong> — und sie entscheiden, ob Sie einfach
          auftauchen, online ein Formular ausfüllen oder sich Wochen im Voraus
          bewerben. Hier die Kurzfassung, vor dem Kleingedruckten.
        </p>

        <h2>Die vier Wege hinein</h2>
        <ul>
          <li>
            <strong>Visumfrei</strong> — Sie reisen einfach ein und erhalten für
            eine festgelegte Zahl von Tagen einen Stempel. Die häufigste
            Regelung für Kurzaufenthalte zwischen befreundeten Ländern.
          </li>
          <li>
            <strong>Visum bei Einreise (VoA)</strong> — Sie erhalten es weiterhin
            an der Grenze, zahlen aber eine Gebühr und stehen manchmal Schlange.
            Verbreitet in weiten Teilen Südostasiens, des Nahen Ostens und
            Afrikas.
          </li>
          <li>
            <strong>E-Visum / Reisegenehmigung (ETA)</strong> — online genehmigt,
            bevor Sie fliegen. Schnell, aber nicht sofort — bewerben Sie sich
            einige Tage im Voraus. (Das ETIAS der EU und Programme wie das
            US-ESTA gehören zu diesem Typ.)
          </li>
          <li>
            <strong>Visumpflicht</strong> — ein vollständiger Antrag bei einem
            Konsulat, mit Dokumenten und Vorlaufzeit. Rechnen Sie mit Wochen,
            nicht Tagen.
          </li>
        </ul>

        <h2>Die 90/180-Regel, über die alle stolpern</h2>
        <p>
          Die meisten visumfreien Aufenthalte sind gedeckelt, und die Obergrenze
          wird leicht falsch verstanden. Der Schengen-Raum — der größte Teil
          Kontinentaleuropas — erlaubt vielen Besuchern einen Aufenthalt von{" "}
          <strong>90 Tagen innerhalb eines beliebigen rollierenden
          180-Tage-Zeitraums</strong>. Es sind nicht 90 Tage pro Land, und die
          Zählung setzt sich nicht zurück, wenn Sie ins nächste Land weiterziehen:
          Der gesamte Raum zählt als einer, und die 180 Tage rollen immer weiter.
          Bei einem Überschreiten, selbst aus Versehen, riskieren Sie Geldbußen
          oder ein Einreiseverbot. Steht Europa auf Ihrer engeren Liste, zählen
          Sie die Tage sorgfältig.
        </p>

        <h2>Es ist Ihr Reisepass, der entscheidet</h2>
        <p>
          Dasselbe Reiseziel kann für die eine Staatsangehörigkeit visumfrei und
          für eine andere visumpflichtig sein — „Passkraft“ ist schlicht, wie
          viele Orte Ihr Reisepass ohne Papierkram öffnet. Es zählt also allein
          die Antwort für <em>Ihren</em> Reisepass in Bezug auf <em>jenes</em>{" "}
          Land; die Erfahrung einer Bekannten mit einem anderen Reisepass sagt
          Ihnen wenig.
        </p>

        <h2>Besuchen ist nicht Leben</h2>
        <p>
          Ein entscheidender Haken: Die visumfreie Einreise erlaubt Ihnen, zu{" "}
          <em>besuchen</em>, meist ohne das Recht, zu arbeiten oder langfristig zu
          bleiben. Um tatsächlich umzuziehen, brauchen Sie einen Weg für einen
          Langzeitaufenthalt — eine Arbeitserlaubnis, ein Aufenthalts- oder
          Visum für passives Einkommen oder ein{" "}
          <Link href={`/${l}/guides/digital-nomad-visas-explained`}>
            Visum für digitale Nomaden
          </Link>
          . Betrachten Sie den Touristenstempel als Möglichkeit, sich umzusehen,
          nicht, sich niederzulassen.
        </p>

        <h2>So prüfen Sie Ihren Fall</h2>
        <p>
          Einreiseregeln ändern sich häufig und haben reale Folgen; gleichen Sie
          sie daher mit einer offiziellen Quelle ab — der Einwanderungs- oder
          Außenministeriumsseite des Ziellandes oder den Reisehinweisen Ihrer
          eigenen Regierung — kurz vor Ihrer Reise, nicht Monate vorher. Nutzen
          Sie unsere{" "}
          <Link href={`/${l}/countries`}>Länderseiten</Link>, um in die engere
          Wahl zu nehmen, wo Sie leben würden, und bestätigen Sie dann den
          Einreiseweg für Ihren Reisepass, bevor Sie irgendetwas buchen.
        </p>
      </>
    ),
  },
  "cost-of-living-in-singapore": {
    title:
      "Die wahren Lebenshaltungskosten in Singapur (2026): ein Budget-Leitfaden für Expats",
    excerpt:
      "Singapur zählt zu den teuersten Städten der Welt — doch die Kosten sind ungleich verteilt. Hier erfahren Sie, was das Budget wirklich treibt, was ehrlich günstig bleibt und wie viel eine Einzelperson, ein Paar und eine Familie tatsächlich brauchen.",
    // NOTE: rows 2–4 skipped — this translation does not name Tokyo, Kuala Lumpur, or "safest cities we rank".
    Body: ({ l }) => (
      <>
        <p>
          Singapur landet in fast jedem Ranking der „teuersten Städte“ ganz weit
          oben, und Neuankömmlinge stellen sich auf ein brutales Budget ein. Die
          Realität ist interessanter: Die Kosten sind hier <em>ungleich
          verteilt</em>, nicht durchweg hoch. Ein paar Kategorien richten echten
          Schaden an; alles andere ist überraschend handhabbar, und manches davon
          ist Weltklasse und günstig. Verstehen Sie, was wohin gehört, und
          Singapur wird zu einem sehr lebenswerten — ja sogar vernünftigen — Ort,
          um zu verdienen und zu sparen.
        </p>

        <h2>Warum Singapur teuer ist — und warum das nur die halbe Geschichte ist</h2>
        <p>
          Zwei Dinge beherrschen ein Budget in Singapur: <strong>Wohnen</strong>{" "}
          und <strong>Autos</strong>. Private Mieten sind happig, und ein Auto zu
          besitzen bedeutet, zuerst ein Certificate of Entitlement (COE) zu
          kaufen, das mehr kosten kann als das Fahrzeug selbst. Rechnen Sie einen
          Aufschlag auf importierte Waren, Alkohol und das Essen im Restaurant
          hinzu, und schon haben Sie den Ruf, der einem die Tränen in die Augen
          treibt. Der Lebenshaltungskosten-Index in der Schlagzeile, den Sie auf
          unserem{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>
            Singapur-Städteprofil
          </Link>{" "}
          sehen, wird ganz überwiegend von diesen Posten getrieben.
        </p>

        <h2>Was ehrlich günstig bleibt</h2>
        <p>
          Die Kehrseite schafft es selten in die Rankings. Der öffentliche
          Nahverkehr ist schnell, sauber und preiswert — die MRT und die Busse
          erschließen die ganze Insel, sodass die meisten Einwohner nie ein Auto
          brauchen. Hawker-Center servieren ein volles, gutes Essen für ein paar
          Dollar, was die Essenskosten weit unter dem hält, was ein globales
          Finanzzentrum „kosten sollte“. Die öffentliche Gesundheitsversorgung ist
          ausgezeichnet und subventioniert, und die Stadt ist äußerst sicher.
          Stützt sich Ihr Lebensstil auf diese Dinge — Nahverkehr, Hawker-Essen,
          öffentliche Leistungen —, ist Singapur ein Schnäppchen im Gewand einer
          Luxusausgabe.
        </p>

        <h2>Wohnen: die eine Entscheidung, die Ihr ganzes Budget festlegt</h2>
        <p>
          Nichts bewegt Ihr Budget in Singapur so sehr wie das Wo und Wie Ihres
          Wohnens. Ein privates Condo in den zentralen Bezirken ist ein ganz
          anderes Kosten-Universum als eine ältere HDB-Wohnung (aus dem
          öffentlichen Wohnungsbau) in den Vororten, die Ausländer mieten können
          und in der ein großer Teil der Bevölkerung lebt. Ein einzelnes Zimmer in
          einer geteilten Wohnung zu mieten ist noch einmal günstiger. Legen Sie
          zuerst die Wohnkategorie fest; der Rest des Budgets ergibt sich daraus.
          Unser{" "}
          <Link href={`/${l}/cost-of-living/singapore-sg`}>Städteprofil</Link>{" "}
          führt aktuelle Mietzahlen für das Zentrum und außerhalb davon.
        </p>

        <h2>Brauchen Sie ein Auto? Mit ziemlicher Sicherheit nicht</h2>
        <p>
          Das COE-System begrenzt bewusst die Zahl der Autos, sodass ein
          zehnjähriges Recht, eines zu besitzen, versteigert wird — und in knappen
          Jahren kann es allein den Preis des Autos übersteigen. Rechnen Sie
          Parken, Benzin und Versicherung hinzu, und privater Autobesitz ist ein
          echter Luxus. Die gute Nachricht: Sie werden es nicht vermissen.
          Zwischen MRT, Bussen und Ride-Hailing fahren die meisten Expats hier
          schlicht nicht selbst. Auf das Auto zu verzichten ist der größte einzelne
          Hebel, den ein ankommender Haushalt über seine Kosten in Singapur hat.
        </p>

        <h2>Ein realistisches Monatsbudget nach Haushalt</h2>
        <p>
          Weil die Wohnkosten so stark schwanken, denken Sie in Spannen und legen
          Sie Ihre eigenen Zahlen fest, statt einer einzigen Angabe zu trauen. Als
          grobe Form:
        </p>
        <ul>
          <li>
            <strong>Eine Einzelperson</strong>, die bescheiden lebt — Zimmer oder
            kleine Wohnung, Hawker-Essen, kein Auto —, kann die Kosten für eine
            Stadt mit hohem Einkommensniveau im Rahmen halten.
          </li>
          <li>
            <strong>Ein Paar</strong>, das eine Einzimmerwohnung im oder nahe dem
            Zentrum mietet, legt vor allem bei der Miete zu; die laufenden Ausgaben
            verdoppeln sich kaum.
          </li>
          <li>
            <strong>Eine Familie</strong> ist der Punkt, an dem Singapur seinem Ruf
            gerecht wird: ein größeres Condo plus Gebühren für internationale
            Schulen (oft so hoch wie die Miete, pro Kind) kann das Budget
            vervielfachen.
          </li>
        </ul>
        <p>
          Um echte Zahlen auf Ihre eigene Lage zu legen, lassen Sie sie durch
          unseren{" "}
          <Link href={`/${l}/calculators/cost-of-living-budget-calculator`}>
            Rechner für das Lebenshaltungskosten-Budget
          </Link>{" "}
          laufen — wählen Sie Singapur, stellen Sie Ihren Haushalt und Lebensstil
          ein, und er zerlegt den Monat in Miete, Essen, Verkehr und den Rest.
        </p>

        <h2>Das Gehalt, das Sie brauchen — und wie es sich mit den USA vergleicht</h2>
        <p>
          „Wie viel muss ich in Singapur verdienen?“ beantwortet man am besten über
          die Äquivalenz: Nehmen Sie ein Gehalt, das Sie verstehen, und skalieren
          Sie es mit dem Kostenunterschied. Der meistgesuchte Vergleich ist jener
          mit den Vereinigten Staaten, und er fällt knapper aus, als die Leute
          erwarten, sobald man berücksichtigt, was Singapur günstig macht. Sehen
          Sie es aufgeschlüsselt unter{" "}
          <Link href={`/${l}/compare-countries/singapore-vs-united-states`}>
            Singapur vs. die Vereinigten Staaten
          </Link>
          , und lesen Sie die Methode in unserem Leitfaden über{" "}
          <Link href={`/${l}/guides/salary-you-need-to-move-abroad`}>
            das Gehalt, das Sie für einen Umzug ins Ausland brauchen
          </Link>
          . Die niedrige Einkommensteuer Singapurs — keine Kapitalertragsteuer,
          moderate Spitzensätze — bedeutet, dass Ihr <em>Brutto</em> und Ihr{" "}
          <em>Netto</em> weit näher beieinanderliegen als im Hochsteuer-Europa, was
          den Vergleich weiter schmeichelt.
        </p>

        <h2>Der Zugang: Arbeitsvisa, kurz gefasst</h2>
        <p>
          Die meisten ausländischen Fachkräfte kommen mit einem Employment Pass,
          der an ein Jobangebot oberhalb einer Gehaltsschwelle gebunden ist, mit
          weiteren Pässen für mittelqualifizierte Tätigkeiten und Unternehmer. Die
          Regeln und Schwellen ändern sich regelmäßig, betrachten Sie dies also als
          Orientierung, nicht als Beratung — die Steuer- und Wirtschaftskennzahlen
          des Landes finden Sie in unserer{" "}
          <Link href={`/${l}/countries`}>Länderübersicht</Link>, und Sie sollten
          die aktuellen Kriterien für die Pässe auf dem offiziellen
          Regierungsportal bestätigen.
        </p>

        <h2>Also, lohnt sich Singapur?</h2>
        <p>
          Für einen Gutverdiener, eine Familie, die Sicherheit, Schulen und
          Gesundheitsversorgung schätzt, oder für jeden, der eine saubere,
          effiziente Basis in Asien sucht, kann Singapur zugleich komfortabel{" "}
          <em>und</em> ein starker Ort zum Sparen sein — gerade weil die Steuer
          niedrig und das Nötigste günstig ist. Am knappsten wird es für Familien,
          die auf internationale Schulen und ein zentrales Condo festgelegt sind,
          und für jeden, dessen Lebensstil von einem Auto abhängt. Beantworten Sie
          die Fragen zu Wohnen und Auto ehrlich, und Sie kennen Ihre Antwort. Nicht
          sicher, ob Singapur überhaupt das Richtige ist? Unser{" "}
          <Link href={`/${l}/find-your-city`}>Finde-deine-Stadt-Tool</Link> ordnet
          Städte nach dem, was Ihnen wichtig ist.
        </p>
        <p>
          Ein ehrlicher Vorbehalt: Die Zahlen hinter Lebenshaltungskosten-
          Vergleichen sind Schätzungen, die sich mit Mieten und Wechselkursen
          bewegen, und nichts hiervon ist Finanz- oder Einwanderungsberatung.
          Nutzen Sie dies zum Planen und bestätigen Sie dann die zwei oder drei
          Zahlen, die am wichtigsten sind — Miete, Schulbildung und Ihren Pass —
          anhand einer aktuellen lokalen Quelle, bevor Sie sich festlegen.
        </p>
      </>
    ),
  },
  "digital-nomad-visa-guide": {
    title:
      "Digital-Nomad-Visa: wie sie funktionieren und wie Sie eine Basis wählen",
    excerpt:
      "Ein Remote-Work-Visum erlaubt Ihnen, legal irgendwo zu leben, während Sie Ihr Einkommen aus dem Ausland beziehen. Hier erfahren Sie, was ein Digital-Nomad-Visum wirklich ist, was Sie vor dem Antrag prüfen sollten und wie Sie eine Stadt wählen, die Sie sich leisten können.",
    // NOTE: rows 10–12 skipped — this translation has no phrase for "best cities for digital nomads", "cost-of-living budget calculator", or "which nomad visas you can qualify for" in this guide.
    Body: ({ l }) => (
      <>
        <p>
          „Digital Nomad Visa“ ist einer der meistgesuchten Umzugsbegriffe — und
          einer der am meisten missverstandenen. Es ist kein Schlupfloch und kein
          Touristenstempel. Es ist eine bestimmte Aufenthaltserlaubnis, die es
          Ihnen erlaubt, legal in einem Land zu leben, während Sie Ihr Einkommen
          von Arbeitgebern oder Kunden <em>außerhalb</em> dieses Landes beziehen.
          Hier die ehrliche, praktische Version.
        </p>

        <h2>Was ein Digital-Nomad-Visum wirklich ist</h2>
        <p>
          Ein Touristenvisum erlaubt Ihnen den Besuch; es verbietet meist das
          Arbeiten und begrenzt Sie auf wenige Monate. Ein Digital-Nomad-Visum
          (manchmal Remote-Work- oder „Independent-Worker“-Visum genannt) ist für
          Menschen gemacht, deren Job mit ihnen reist: Sie weisen nach, dass Ihr
          Einkommen aus dem Ausland stammt, und erhalten im Gegenzug das
          Aufenthaltsrecht — typischerweise <strong>6 Monate bis 2 Jahre</strong>,
          oft verlängerbar. Dutzende Länder bieten inzwischen eines an, von
          Portugal, Spanien und Estland bis zu den VAE, Thailand und mehreren
          karibischen Staaten.
        </p>

        <h2>Was Sie vor dem Antrag prüfen sollten</h2>
        <p>
          Die Werbung dreht sich immer um Strände; die Entscheidung dreht sich
          immer um das Kleingedruckte. Fünf Dinge entscheiden, ob ein
          Nomadenvisum das Richtige für Sie ist:
        </p>
        <ul>
          <li>
            <strong>Einkommensanforderung.</strong> Fast jedes Programm legt ein
            monatliches Mindesteinkommen fest — üblicherweise irgendwo zwischen
            etwa €2,500–€4,000, nachzuweisen mit aktuellen Gehaltsabrechnungen
            oder Kontoauszügen. Teurere Länder setzen höhere Hürden. Liegen
            diese Nachweise als PDFs oder Fotos vor,{" "}
            <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
              verwandelt sie ein Werkzeug wie OCRSnip in eine saubere Tabelle
            </a>{" "}
            für den Antrag.
          </li>
          <li>
            <strong>Steuern.</strong> Das ist der Teil, den die meisten falsch
            verstehen. Ein Visum ist Einwanderungsrecht, kein Steuerrecht. Wer
            länger als ~183 Tage bleibt, wird oft <em>steuerlich ansässig</em>,
            selbst bei ausländischem Einkommen — auch wenn manche Länder
            Neuankömmlingen besondere Pauschalsätze oder Befreiungen bieten.
            Kalkulieren Sie die Steuer, bevor Sie sich in den Ort verlieben.
          </li>
          <li>
            <strong>Dauer &amp; Verlängerung.</strong> Ein 1-Jahres-Visum, das Sie
            nicht verlängern können, ist ein ganz anderer Lebensplan als ein
            2-Jahres-Visum, das zur dauerhaften Niederlassung führt. Prüfen Sie
            den Weg, nicht nur den Einstieg.
          </li>
          <li>
            <strong>Familie.</strong> Ob Ehepartner und Kinder mitkommen dürfen —
            und ob sie arbeiten oder studieren dürfen — variiert stark und
            verändert die Rechnung.
          </li>
          <li>
            <strong>Krankenversicherung.</strong> Fast alle verlangen eine private
            internationale Krankenversicherung für den gesamten Aufenthalt; planen
            Sie sie vom ersten Tag an ein.
          </li>
        </ul>

        <h2>Dann wählen Sie eine Stadt, die Sie sich wirklich leisten können</h2>
        <p>
          Die Einkommenshürde zu erfüllen ist nur die halbe Frage — die andere
          Hälfte ist, was dieses Einkommen <em>kauft</em>, sobald Sie angekommen
          sind. Dieselben €3,000/Monat bedeuten ein bequemes Leben in{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lisbon</Link> oder{" "}
          <Link href={`/${l}/cost-of-living/tallinn-ee`}>Tallinn</Link> und ein
          knappes in <Link href={`/${l}/cost-of-living/singapore-sg`}>Singapore</Link>{" "}
          oder <Link href={`/${l}/cost-of-living/zurich-ch`}>Zurich</Link>. Genau
          für diese Lücke
          ist diese Seite da: Sehen Sie sich die{" "}
          <Link href={`/${l}/best/cheapest`}>günstigsten Städte zum Leben</Link>{" "}
          an, durchstöbern Sie das Steuer- und Kostenprofil eines Landes in der{" "}
          <Link href={`/${l}/countries`}>Länderübersicht</Link> und{" "}
          <Link href={`/${l}`}>vergleichen Sie dann zwei Städte nebeneinander</Link>,
          um zu sehen, welches Gehalt jede wirklich erfordert.
        </p>

        <h2>Eine einfache Methode für die engere Auswahl</h2>
        <p>
          Gehen Sie in dieser Reihenfolge vor: (1) Listen Sie die Länder auf,
          deren Nomadenvisum Sie beim Einkommen tatsächlich erfüllen; (2) streichen
          Sie jene, deren steuerliche Behandlung ausländischen Einkommens ein
          Ausschlusskriterium ist; (3) ordnen Sie die verbleibenden Städte nach den
          Lebenshaltungskosten im Verhältnis zu Ihrem Einkommen; (4) prüfen Sie die
          zwei oder drei Kosten, die Ihnen am wichtigsten sind — Miete,
          Krankenversicherung und Steuern — anhand einer aktuellen lokalen Quelle.
          Das Visum bringt Sie durch die Tür; die Lebenshaltungskosten entscheiden,
          ob Sie bleiben würden.
        </p>

        <p>
          Ein ehrlicher Vorbehalt: Visabestimmungen und Einkommensgrenzen ändern
          sich häufig, und nichts hiervon ist Rechts- oder Einwanderungsberatung.
          Nutzen Sie dies für die engere Auswahl und bestätigen Sie dann jede
          Anforderung auf dem offiziellen Regierungsportal des Ziellandes, bevor
          Sie sich festlegen.
        </p>
      </>
    ),
  },
  "cost-of-living-index-explained": {
    title: "Was ein Lebenshaltungskosten-Index von 100 wirklich bedeutet",
    excerpt:
      "Jede Vergleichsseite wirft mit einer „Index“-Zahl um sich. Hier erfahren Sie, was sie tatsächlich misst, warum der US-Durchschnitt als Basis dient und wie Sie sie lesen, ohne sich täuschen zu lassen.",
    Body: ({ l }) => (
      <>
        <p>
          Wenn Sie schon einmal eine Umzugsseite durchstöbert haben, kennen Sie
          das: Eine Stadt wird mit einer einzigen Zahl beschrieben — einem Index
          von 62, 154 oder 100. Das wirkt präzise, doch die meisten Menschen
          haben keine Ahnung, was da eigentlich gezählt wird. Hier die ehrliche
          Version.
        </p>
        <h2>Die Basis ist eine Wahl, kein Naturgesetz</h2>
        <p>
          Ein Lebenshaltungskosten-Index braucht einen Bezugspunkt. Bei CostTrek,
          und bei den meisten englischsprachigen Tools, ist dieser Bezugspunkt{" "}
          <strong>die durchschnittliche US-Stadt, festgelegt auf 100</strong>.
          Eine Stadt bei 60 ist also rund 40 % günstiger als eine typische
          amerikanische Stadt; eine Stadt bei 150 ist etwa 50 % teurer. Die Basis
          könnte genauso gut London oder der weltweite Durchschnitt sein — die
          Zahlen würden sich verschieben, aber die <em>Rangfolge</em> zwischen
          den Städten bliebe gleich.
        </p>
        <h2>Was in die Zahl einfließt</h2>
        <p>
          Ein guter Index kombiniert mehrere Ausgabenkörbe, nicht nur die Miete:
          Wohnen, Lebensmittel, Verkehr, Nebenkosten, Gesundheit sowie Waren und
          Dienstleistungen des täglichen Bedarfs. Wohnen fällt meist am stärksten
          ins Gewicht, weil es der größte und variabelste Kostenpunkt ist. Deshalb
          kann eine Stadt insgesamt &quot;günstig&quot; wirken, während eine
          bestimmte Kategorie — etwa Verkehr oder Gesundheit — tatsächlich teuer
          ist.
        </p>
        <h2>Lesen Sie die Aufschlüsselung, nicht nur die Schlagzeile</h2>
        <p>
          Der einzelne Index ist ein Ausgangspunkt, niemals die Antwort. Zwei
          Städte mit derselben Gesamtzahl können sich völlig unterschiedlich
          anfühlen: die eine mit günstiger Miete und teurem Essen, die andere
          umgekehrt. Öffnen Sie stets die Kategorie-Aufschlüsselung und wägen Sie
          sie gegen Ihr eigenes <em>Ausgabeverhalten</em> ab. Ein autoabhängiger
          Vorort und ein gut angebundenes Stadtzentrum belasten Ihr Budget an
          ganz unterschiedlichen Stellen.
        </p>
        <h2>Indizes sind Schätzungen — behandeln Sie sie so</h2>
        <p>
          Preise ändern sich ständig, Währungen schwanken, und kein Datensatz ist
          für jede Stadt perfekt aktuell. Nutzen Sie den Index, um eine engere
          Auswahl zu treffen und zu vergleichen, und prüfen Sie dann die zwei oder
          drei Kosten, die Ihnen am wichtigsten sind — meist Miete und Steuern —
          anhand einer lokalen, aktuellen Quelle, bevor Sie sich festlegen.
        </p>
        <p>
          Bereit, es in Aktion zu sehen?{" "}
          <Link href={`/${l}`}>Vergleichen Sie zwei beliebige Städte</Link> oder
          durchstöbern Sie die{" "}
          <Link href={`/${l}/best/cheapest`}>günstigsten Städte in unserem Index</Link>.
        </p>
      </>
    ),
  },
  "how-to-compare-cities-before-moving": {
    title: "So vergleichen Sie zwei Städte vor dem Umzug (eine praktische Checkliste)",
    excerpt:
      "Die Miete ist die Schlagzeile, aber selten das, was einen Umzug gelingen oder scheitern lässt. Eine Schritt-für-Schritt-Methode, zwei Städte über den Preis hinaus zu vergleichen.",
    Body: ({ l }) => (
      <>
        <p>
          Die Wahl zwischen zwei Städten beginnt meist mit der Miete und endet in
          Reue, denn die Miete ist nur eine Zeile eines viel längeren Budgets.
          Hier ist eine Reihenfolge, die die Dinge erfasst, die man leicht
          vergisst.
        </p>
        <h2>1. Beginnen Sie mit dem Nettolohn, nicht dem Bruttogehalt</h2>
        <p>
          Ein höheres Gehalt in einem Hochsteuerland kann Ihnen weniger übrig
          lassen als ein bescheidenes Gehalt an einem steuergünstigen Ort.
          Vergleichen Sie den <strong>Spitzensteuersatz</strong> und die
          Sozialabgaben beider Länder und denken Sie dann in Kategorien dessen,
          was tatsächlich auf Ihrem Konto landet. Unsere{" "}
          <Link href={`/${l}/countries`}>Länderseiten</Link> stellen die
          wichtigsten Steuerkennzahlen nebeneinander.
        </p>
        <h2>2. Orientieren Sie sich an echter Miete, im Viertel Ihrer Wahl</h2>
        <p>
          Die städtische Durchschnittsmiete verbirgt riesige Unterschiede.
          Schauen Sie sich eine Einzimmerwohnung im <em>Zentrum</em> gegenüber{" "}
          <em>außerhalb</em> des Zentrums an und seien Sie ehrlich, wo Sie
          tatsächlich wohnen würden. Ein 20 Minuten längerer Arbeitsweg kann die
          Miete um ein Drittel senken.
        </p>
        <h2>3. Rechnen Sie Ihren Lebensstil um, nicht nur Ihre Miete</h2>
        <p>
          Addieren Sie die Kosten, die Ihren Alltag abbilden: Essengehen,
          Nahverkehrsticket, Fitnessstudio, Nebenkosten, Internet. Wer zu Hause
          kocht und Rad fährt, erlebt eine Stadt völlig anders als jemand, der
          auswärts isst und Auto fährt. Nutzen Sie das Gehaltsäquivalenz-Tool auf
          jeder{" "}
          <Link href={`/${l}`}>Vergleichsseite</Link>, um Ihr aktuelles Einkommen
          in das umzurechnen, was Sie bräuchten, um anderswo genauso zu leben.
        </p>
        <h2>4. Wägen Sie die nicht-monetären Faktoren ab</h2>
        <p>
          Sicherheit, Gesundheitsversorgung, Luftqualität, Klima,
          Internetgeschwindigkeit, Sprache und Visumszugang tauchen in einer
          Mietzahl nicht auf, prägen aber den Alltag — und manche sind K.-o.-
          Kriterien. Eine Stadt, die 30 % günstiger ist, aber ein Visum
          erfordert, das Sie nicht bekommen können, ist in Wahrheit keine Option.
        </p>
        <h2>5. Gegencheck mit Einheimischen</h2>
        <p>
          Daten grenzen das Feld ein; Menschen bestätigen es. Sobald Sie eine
          engere Auswahl von zwei oder drei haben, suchen Sie ein Forum oder eine
          Bekanntschaft vor Ort und stellen Sie die unbequemen Fragen — Kautionen,
          versteckte Gebühren, wie schwer es wirklich ist, eine Wohnung zu finden.
        </p>
        <p>
          Ein guter Anfang:{" "}
          <Link href={`/${l}/cost-of-living/lisbon-pt`}>Lissabon</Link>,{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlin</Link> oder{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Bangkok</Link> — und
          stellen Sie dann Ihren Favoriten Ihrer Heimatstadt gegenüber.
        </p>
      </>
    ),
  },
  "salary-you-need-to-move-abroad": {
    title: "Wie viel Gehalt brauchen Sie wirklich, um ins Ausland zu ziehen?",
    excerpt:
      "Die ehrliche Antwort lautet „es kommt darauf an, wohin“ — aber es gibt einen einfachen Weg, Ihr aktuelles Einkommen in ein Zielgehalt für jeden Ort der Welt umzurechnen.",
    Body: ({ l }) => (
      <>
        <p>
          &quot;Wie viel muss ich dort verdienen?&quot; ist die Frage hinter
          jedem Umzug. Die gute Nachricht: Sie können sie mit einer einzigen
          Rechnung beantworten, ausgehend von einem Gehalt, das Sie bereits
          verstehen — Ihrem aktuellen.
        </p>
        <h2>Die Äquivalenzmethode</h2>
        <p>
          Um denselben Lebensstandard zu halten, multiplizieren Sie Ihr aktuelles
          Gehalt mit dem Verhältnis der beiden Kostenindizes. Hat Ihre Stadt einen
          Index von 100 und die neue Stadt 70, brauchen Sie rund{" "}
          <strong>70 % Ihres aktuellen Gehalts</strong>, um genauso zu leben. Liegt
          die neue Stadt bei 150, brauchen Sie etwa 50 % mehr. Jede{" "}
          <Link href={`/${l}`}>Vergleichsseite</Link> macht das für Sie — geben Sie
          Ihr Gehalt ein und lesen Sie das Äquivalent ab.
        </p>
        <h2>Dann passen Sie es an die Steuern an</h2>
        <p>
          Die Äquivalenz funktioniert über die <em>Ausgaben</em>, aber Sie werden{" "}
          <em>brutto</em> bezahlt. Ein Land mit einem Spitzensatz von 45 % und
          hohen Sozialabgaben braucht eine größere Bruttozahl, um dasselbe Netto
          zu erreichen, als ein Land mit pauschalen 10 %. Prüfen Sie die
          Steuerkennzahlen beider Städte, bevor Sie die Zahl in ein Jobangebot
          übersetzen.
        </p>
        <h2>Vergessen Sie die einmaligen Kosten nicht</h2>
        <p>
          Ein Umzug ist nicht nur das monatliche Budget. Kalkulieren Sie Flüge,
          eine Kaution (oft 1–3 Monatsmieten), Visumsgebühren, Transport oder
          Neuanschaffung von Möbeln sowie einen Puffer für die Wochen, bevor Ihr
          Einkommen einsetzt. Eine Faustregel: Haben Sie drei bis sechs Monate der
          Ausgaben der neuen Stadt angespart, bevor Sie aufbrechen. Um dieses
          Ziel in einen monatlichen Betrag umzurechnen, rechnet ein{" "}
          <a href="https://calclumen.com/" target="_blank" rel="nofollow noopener">
            Sparziel-Rechner
          </a>{" "}
          vom gewünschten Abreisedatum zurück.
        </p>
        <h2>Wo Ihr Geld am weitesten reicht</h2>
        <p>
          Wenn maximale Kaufkraft das Ziel ist, schauen Sie sich Städte an, in
          denen derselbe Euro einfach mehr kauft — viele davon liegen in
          Südostasien, Lateinamerika und Mitteleuropa. Unsere{" "}
          <Link href={`/${l}/best/cheapest`}>Liste der günstigsten Städte</Link> und{" "}
          <Link href={`/${l}/best/nomad`}>die besten Städte für digitale Nomaden</Link>{" "}
          sind ein schneller Weg, sie zu entdecken.
        </p>
      </>
    ),
  },
  "cheapest-places-to-live-and-the-catch": {
    title: "Die günstigsten Orte zum Leben weltweit — und der Haken",
    excerpt:
      "Spottbillige Miete gibt es wirklich, aber „günstig“ kommt immer mit Kompromissen. Worauf Sie über den Preis hinaus achten sollten, wenn niedrige Lebenshaltungskosten locken.",
    Body: ({ l }) => (
      <>
        <p>
          Es ist tatsächlich möglich, für einen Bruchteil eines westlichen Budgets
          gut zu leben. Doch die günstigsten Städte in jedem Index teilen ein paar
          Muster, die man verstehen sollte, bevor man ein One-Way-Ticket kauft.
        </p>
        <h2>Warum sie günstig sind</h2>
        <p>
          Niedrige Lebenshaltungskosten spiegeln meist niedrigere lokale Löhne und
          eine schwächere Währung wider, kein Geschenk. Das ist großartig, wenn
          Ihr Einkommen aus dem Ausland kommt — ein Remote-Job oder Ersparnisse —
          und deutlich weniger großartig, wenn Sie vor Ort verdienen wollen. Die
          Arbitrage funktioniert nur in eine Richtung.
        </p>
        <h2>Die Kompromisse, die zu prüfen sind</h2>
        <ul>
          <li>
            <strong>Gesundheitsversorgung</strong> — öffentliche Systeme können
            dünn sein; kalkulieren Sie eine private Versicherung ein.
          </li>
          <li>
            <strong>Luftqualität &amp; Infrastruktur</strong> — manche
            günstigen Megastädte haben erhebliche Umweltverschmutzung oder
            unzuverlässige Versorgung.
          </li>
          <li>
            <strong>Visa</strong> — eine günstige Stadt, in der Sie nur 30 Tage
            bleiben dürfen, ist kein Zuhause. Prüfen Sie Optionen für
            Aufenthalt und digitale Nomaden.
          </li>
          <li>
            <strong>Bankwesen &amp; Logistik</strong> — Geld transferieren, eine
            SIM-Karte bekommen, einen Mietvertrag unterschreiben kann schwieriger
            sein als zu Hause.
          </li>
        </ul>
        <h2>Wie man eine „Günstigste“-Liste richtig nutzt</h2>
        <p>
          Behandeln Sie sie als Generator für eine engere Auswahl, nicht als
          Urteil. Nehmen Sie die obersten paar aus unserem{" "}
          <Link href={`/${l}/best/cheapest`}>Ranking der günstigsten Städte</Link>,
          öffnen Sie dann die Seite jeder Stadt und lesen Sie die Abschnitte zur
          Lebensqualität und zu Visa. Ein Ort wie{" "}
          <Link href={`/${l}/cost-of-living/bishkek-kg`}>Bischkek</Link> ist
          erstaunlich erschwinglich mit einer pauschalen Steuer von 10 % — aber
          Sie werden Winter, Gesundheitsversorgung und Konnektivität gegen die
          Ersparnisse abwägen wollen.
        </p>
        <p>
          Die richtige Antwort ist die günstigste Stadt, die dennoch <em>Ihre</em>{" "}
          nicht verhandelbaren Ansprüche erfüllt — nicht die niedrigste Zahl auf
          der Liste.
        </p>
      </>
    ),
  },
  "taxes-when-you-relocate": {
    title: "Steuern beim Umzug: Einkommensteuer, Mehrwertsteuer und was Ihnen bleibt",
    excerpt:
      "Zwei Städte können identische Mieten und völlig unterschiedliche Nettoeinkommen haben. Eine verständliche Tour durch die Steuern, die entscheiden, wie viel Ihnen tatsächlich bleibt.",
    Body: ({ l }) => (
      <>
        <p>
          Die Lebenshaltungskosten sagen Ihnen, was die Dinge kosten; die Steuern
          sagen Ihnen, wie viel Sie überhaupt zum Ausgeben haben. Ignorieren Sie
          sie, und eine &quot;günstigere&quot; Stadt kann Sie klammheimlich ärmer
          machen.
        </p>
        <h2>Einkommensteuer: Der Spitzensatz ist nur die halbe Geschichte</h2>
        <p>
          Länder werben mit einem Spitzengrenzsteuersatz — 10 % in Kirgisistan,
          45 % in Deutschland, 0 % in den VAE. Doch die meisten Systeme sind
          progressiv, Sie zahlen den Spitzensatz also nur auf Einkommen über einer
          Schwelle, und viele fügen obendrauf{" "}
          <strong>Sozialversicherungsbeiträge</strong> hinzu, die es mit der
          eigentlichen Steuer aufnehmen können. Vergleichen Sie sowohl die
          Einkommensteuer- als auch die Sozialabgabenzeile auf unseren{" "}
          <Link href={`/${l}/countries`}>Länderseiten</Link>.
        </p>
        <h2>Mehrwertsteuer / Umsatzsteuer: die unsichtbaren 5–25 %</h2>
        <p>
          Verbrauchssteuern sind in die Preise eingebacken, deshalb vergisst man
          sie leicht — doch sie reichen von etwa 5 % bis über 25 %. Ein Land mit
          niedriger Einkommensteuer, aber über 20 % Mehrwertsteuer holt sich einen
          Teil davon an der Kasse zurück. Das ist am wichtigsten für Menschen, die
          einen großen Teil ihres Einkommens vor Ort ausgeben.
        </p>
        <h2>Steuerpflicht und die 183-Tage-Regel</h2>
        <p>
          Die meisten Länder behandeln Sie als steuerlich ansässig, sobald Sie
          rund <strong>183 Tage</strong> im Jahr dort verbringen — ab dann kann Ihr
          weltweites Einkommen vor Ort steuerpflichtig werden. Wenn Sie Ihre Zeit
          auf mehrere Länder aufteilen, ist dies die wichtigste einzelne Zahl, die
          Sie verstehen müssen, und die, für die sich professionelle Beratung am
          meisten lohnt.
        </p>
        <h2>Sonderregelungen für Neuankömmlinge</h2>
        <p>
          Mehrere Länder umwerben qualifizierte Zuwanderer und Remote-Arbeitende
          mit steuerermäßigten Programmen — Portugal, Italien und andere haben
          Varianten davon betrieben. Sie können die Rechnung drastisch verändern,
          haben aber Bedingungen und Ablaufdaten. Überprüfen Sie die aktuellen
          Regeln, bevor Sie sich darauf verlassen.
        </p>
        <h2>Das Fazit</h2>
        <p>
          Bevor Sie Mieten vergleichen, vergleichen Sie das <em>Netto</em>. Stellen
          Sie zwei Länder gegenüber — zum Beispiel{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            Portugal vs. Deutschland
          </Link>{" "}
          — und betrachten Sie Einkommensteuer, Mehrwertsteuer und
          durchschnittliches Nettogehalt zusammen. Und sprechen Sie für alles
          Verbindliche mit einem Steuerfachmann im Zielland; nichts hiervon ist
          Steuerberatung.
        </p>
      </>
    ),
  },
  "digital-nomad-visas-explained": {
    title: "Visa für digitale Nomaden erklärt: wer sich qualifiziert und wie sie funktionieren",
    excerpt:
      "Eine Welle von Ländern stellt inzwischen Visa aus, die für Remote-Arbeitende gemacht sind. Hier erfahren Sie, wie sie sich von einem Touristenstempel unterscheiden, welches Einkommen sie erwarten und wo ihre Grenzen liegen.",
    // NOTE: rows 13–16 skipped — this translation has no "Where to look right now" paragraph naming Portugal, Malaysia, Estonia or the UAE.
    Body: ({ l }) => (
      <>
        <p>
          Vor einem Jahrzehnt bedeutete Remote-Arbeit aus dem Ausland, von
          Touristenstempeln zu leben und zu hoffen, dass niemand Fragen stellt.
          Heute stellen Dutzende Länder ein eigens dafür geschaffenes{" "}
          <strong>Visum für digitale Nomaden</strong> aus. Sie sind ein echter
          Fortschritt — aber enger gefasst, als das Marketing suggeriert.
        </p>
        <h2>Wie sie sich von einem Touristenvisum unterscheiden</h2>
        <p>
          Ein Touristenvisum erlaubt Ihnen den Besuch; es erlaubt Ihnen nicht zu
          arbeiten, selbst für einen ausländischen Arbeitgeber, und beschränkt Sie
          meist auf 30–90 Tage. Ein Nomadenvisum erlaubt ausdrücklich Remote-
          Arbeit für Kunden oder einen Arbeitgeber <em>außerhalb</em> des Landes
          und läuft in der Regel ein oder zwei Jahre mit der Option auf
          Verlängerung. Der Kompromiss ist Papierkram: Einkommensnachweis,
          Versicherung, ein einwandfreies Führungszeugnis und manchmal eine
          Antragsgebühr im dreistelligen Bereich.
        </p>
        <h2>Die Einkommensanforderung ist der eigentliche Torwächter</h2>
        <p>
          Fast jedes Programm legt ein monatliches Mindesteinkommen fest, und das
          ist die Bedingung, an der die meisten scheitern. Grobe Spannen, die
          Ihnen begegnen werden:
        </p>
        <ul>
          <li>
            <strong>Niedrigere Schwelle</strong> — Teile Südostasiens,
            Lateinamerikas und Mitteleuropas verlangen oft rund 1.000–2.500 EUR
            pro Monat.
          </li>
          <li>
            <strong>Höhere Schwelle</strong> — wohlhabendere und teurere Ziele
            können 3.500 EUR oder mehr fordern, für ein Paar manchmal das
            Doppelte.
          </li>
          <li>
            <strong>Nachweis</strong> — rechnen Sie damit, mehrere Monate an
            Kontoauszügen oder Verträgen vorzulegen, nicht nur eine
            Gehaltsabrechnung.
          </li>
        </ul>
        <h2>Visum, Aufenthaltstitel oder Weg zur Staatsbürgerschaft?</h2>
        <p>
          Verwechseln Sie ein Nomadenvisum nicht mit einem dauerhaften Aufenthalt.
          Die meisten sind befristet und zählen <em>nicht</em> zur
          Staatsbürgerschaft, wobei sich einige in längere Aufenthaltstitel
          umwandeln, wenn Sie bleiben und Steuern zahlen. Lesen Sie das
          Kleingedruckte zu Verlängerungen und dazu, ob verbrachte Zeit zählt,
          bevor Sie langfristige Pläne darauf aufbauen.
        </p>
        <h2>Der Steuerhaken, den niemand bewirbt</h2>
        <p>
          Ein Visum ist die Erlaubnis zu bleiben; es ist kein Versprechen, dass Sie
          nicht besteuert werden. Überschreiten Sie die lokale
          Ansässigkeitsschwelle — oft um die 183 Tage — und Ihr weltweites
          Einkommen kann dort steuerpflichtig werden. Manche Nomadenprogramme
          sehen eine Ausnahme vor, viele nicht. Klären Sie die steuerliche
          Behandlung mit einem Fachmann am Zielort, bevor Sie sich festlegen.
        </p>
        <p>
          Um zu sehen, welche Orte sich für Remote-Arbeit eignen, beginnen Sie mit
          unseren{" "}
          <Link href={`/${l}/best/nomad`}>besten Städten für digitale Nomaden</Link>{" "}
          und prüfen Sie dann die Steuer- und Kostenkennzahlen auf den passenden{" "}
          <Link href={`/${l}/countries`}>Länderseiten</Link>.
        </p>
      </>
    ),
  },
  "health-insurance-for-expats": {
    title: "Krankenversicherung beim Umzug ins Ausland: gesetzlich, privat oder beides",
    excerpt:
      "Das System, das Sie zu Hause absichert, folgt Ihnen selten über eine Grenze. Ein praktischer Blick auf gesetzliche Systeme, private Absicherung und warum Nomaden etwas Zusätzliches brauchen.",
    Body: ({ l }) => (
      <>
        <p>
          Die Krankenversicherung ist der Posten, den man zuletzt einplant und
          zuerst bereut. Sobald Sie gehen, hört Ihr Heimatsystem meist auf zu
          zahlen, und was an seine Stelle tritt, hängt ganz davon ab, wie Sie
          ankommen und wie lange Sie bleiben.
        </p>
        <h2>Gesetzliche Systeme: gut, aber nicht automatisch</h2>
        <p>
          Viele Länder haben eine ausgezeichnete öffentliche
          Gesundheitsversorgung — aber der Zugang ist an den Aufenthalt und in der
          Regel an Beiträge gebunden. Ziehen Sie mit einem Arbeitsvisum an einen
          Ort wie{" "}
          <Link href={`/${l}/cost-of-living/berlin-de`}>Berlin</Link>, treten Sie
          typischerweise über Lohnbeiträge dem gesetzlichen System bei. Kommen Sie
          als Nomade oder Frührentner ohne lokalen Job, können Sie monatelang oder
          ganz ausgeschlossen sein, bis Sie sich qualifizieren.
        </p>
        <h2>Private Absicherung schließt die Lücke</h2>
        <p>
          Eine private Krankenversicherung kauft Tempo und Wahlfreiheit — und für
          Neuankömmlinge <em>ist</em> sie oft die einzige Option, bis der
          Aufenthalt geklärt ist. In manchen Ländern ist der Nachweis einer
          privaten Absicherung eine Visumsvoraussetzung. Sie zählt auch an Orten,
          an denen das öffentliche Angebot dünn ist: In einer Stadt wie{" "}
          <Link href={`/${l}/cost-of-living/bangkok-th`}>Bangkok</Link> verlassen
          sich die meisten Expats auf private Krankenhäuser und Versicherungen
          statt auf das öffentliche System.
        </p>
        <h2>Warum Nomaden internationale Absicherung brauchen</h2>
        <p>
          Eine lokale Police endet an der Grenze. Wenn Sie alle paar Monate
          umziehen, ist ein{" "}
          <strong>globaler oder internationaler Krankenversicherungsplan</strong>,
          der Ihnen zwischen den Ländern folgt — und eine Reise nach Hause abdeckt
          — meist sinnvoller, als lokale Policen aneinanderzureihen. Eine
          Reiseversicherung ist nicht dasselbe; sie ist für kurze Reisen und
          Notfälle gedacht, nicht für laufende Versorgung.
        </p>
        <h2>Was Sie vor dem Abschluss prüfen sollten</h2>
        <ul>
          <li>
            <strong>Geografischer Geltungsbereich</strong> — ist Ihr Heimatland
            eingeschlossen? Viele günstigere Pläne schließen es oder die USA aus.
          </li>
          <li>
            <strong>Vorerkrankungen</strong> — der häufigste Grund, warum ein
            Antrag abgelehnt wird. Geben Sie alles an.
          </li>
          <li>
            <strong>Stationär vs. ambulant</strong> — günstige Pläne decken oft
            nur Krankenhausaufenthalte ab, nicht Routinebesuche.
          </li>
          <li>
            <strong>Verlängerbarkeit und Altersgrenzen</strong> — können Sie die
            Police behalten, wenn Sie älter werden, und springt die Prämie?
          </li>
        </ul>
        <p>
          Nichts davon ist medizinische oder versicherungsbezogene Beratung —
          Absicherung und Anspruch variieren je nach Staatsangehörigkeit und Visum,
          klären Sie die Einzelheiten also mit einem zugelassenen Makler, bevor Sie
          sich auf einen Plan verlassen.
        </p>
      </>
    ),
  },
  "budgeting-a-move-abroad-with-family": {
    title: "Ein Umzug ins Ausland mit Familie: die Kosten, die sich summieren",
    excerpt:
      "Allein umzuziehen bedeutet einen Koffer und eine Kaution. Mit einer Familie umzuziehen vervielfacht die einmaligen Kosten und bringt Schulen, größeren Wohnraum und einen viel größeren Puffer dazu.",
    Body: ({ l }) => (
      <>
        <p>
          Eine einzelne Person kann mit kleinem Budget ins Ausland ziehen und den
          Rest improvisieren. Eine Familie kann das nicht. Die Kosten skalieren
          nicht nur mit der Personenzahl — ganz neue Kategorien tauchen auf, und
          der Puffer, den Sie brauchen, wächst schneller, als Sie erwarten würden.
        </p>
        <h2>Die einmaligen Kosten, vervielfacht</h2>
        <p>
          Flüge, Transport, Kautionen und Visumsgebühren werden alle pro Person
          gezählt. Rechnen Sie Schulanmeldung, neue Möbel für eine größere Wohnung
          und die Kosten hinzu, alles zu ersetzen, was Sie nicht mitbringen
          konnten. Es ist üblich, dass ein Familienumzug ein Mehrfaches eines
          Umzugs allein kostet, noch bevor die erste Monatsmiete überhaupt fällig
          ist. Ein Umzug mit Haustier bringt seine eigene Kostenzeile mit —
          Impfungen, Papierkram und Transport im Voraus, dann laufende Kosten,
          die man leicht unterschätzt;{" "}
          <a href="https://pawdget.com/" target="_blank" rel="nofollow noopener">
            Pawdget schlüsselt auf, was ein Hund wirklich kostet
          </a>{" "}
          nach Rasse und US-Bundesstaat.
        </p>
        <h2>Schulen sind der entscheidende Faktor</h2>
        <p>
          Bildung kann klammheimlich zu Ihrem größten Posten werden. Öffentliche
          Schulen sind vielleicht kostenlos, aber in der Landessprache; interna­
          tionale Schulen lösen das, können aber so viel kosten wie die Miete — pro
          Kind. Ihre Optionen laufen meist auf Folgendes hinaus:
        </p>
        <ul>
          <li>
            <strong>Öffentlich vor Ort</strong> — am günstigsten, am besten für
            die Integration, anfangs am schwersten, wenn es eine Sprachbarriere
            gibt.
          </li>
          <li>
            <strong>Zweisprachig oder privat vor Ort</strong> — ein Mittelweg,
            variabel in Preis und Verfügbarkeit.
          </li>
          <li>
            <strong>International</strong> — vertrauter Lehrplan und
            englischsprachiger Unterricht, aber kalkulieren Sie Tausende pro Kind
            und Jahr.
          </li>
        </ul>
        <h2>Größerer Wohnraum verändert die ganze Gleichung</h2>
        <p>
          Eine Familie braucht Schlafzimmer, und der Sprung von einer Ein- zu einer
          Dreizimmerwohnung ist selten linear — familientaugliche Wohnungen in
          guten Schulbezirken verlangen einen Aufschlag. Wenn Sie Städte
          vergleichen, kalkulieren Sie die Wohnung, die Sie tatsächlich mieten
          würden, nicht den Durchschnitt. Ein schneller Weg, die Zahlen zu prüfen,
          sind unsere{" "}
          <Link href={`/${l}/calculators`}>Rechner</Link>, und wenn Sie Kaufen
          gegen Mieten abwägen, verwandelt der{" "}
          <Link href={`/${l}/calculators/mortgage-calculator`}>
            Hypothekenrechner
          </Link>{" "}
          einen Preis in eine monatliche Zahl.
        </p>
        <h2>Bauen Sie einen größeren Puffer, als Sie denken zu brauchen</h2>
        <p>
          Mit Angehörigen ist &quot;wird sich schon ergeben&quot; kein Plan.
          Streben Sie sechs Monate der Lebenshaltungskosten des Ziels an, angespart
          vor der Abreise, und testen Sie es gegen einen verzögerten Jobstart oder
          eine Währungsschwankung. Diesen Puffer weiter zu strecken ist in einer
          wirklich erschwinglichen Stadt leichter — unsere{" "}
          <Link href={`/${l}/best/cheapest`}>Liste der günstigsten Städte</Link> ist
          ein guter Ort, um eine zu finden, die dennoch die nicht verhandelbaren
          Ansprüche Ihrer Familie erfüllt.
        </p>
      </>
    ),
  },
  "renting-an-apartment-abroad": {
    title: "Eine Wohnung im Ausland mieten: Kautionen, Verträge und Betrug vermeiden",
    excerpt:
      "Der Mietmarkt ist der Ort, an dem Neuankömmlinge das meiste Geld und den meisten Schlaf verlieren. Was Sie von Kautionen, Maklern und Verträgen erwarten können — und wie Sie einen Betrug früh erkennen.",
    Body: ({ l }) => (
      <>
        <p>
          Eine Bleibe zu finden ist die erste echte Prüfung einer neuen Stadt, und
          es ist der Ort, an dem Betrüger ihre beste Arbeit leisten — weil Sie in
          Eile sind, mit den lokalen Gepflogenheiten nicht vertraut und oft schon
          suchen, bevor Sie ankommen. Ein wenig Struktur schützt Ihr Geld und Ihre
          Nerven.
        </p>
        <h2>Kautionen und Bargeld im Voraus</h2>
        <p>
          Rechnen Sie damit, auf einmal viel vorzustrecken: typischerweise ein bis
          drei Monatskautionen plus die erste Monatsmiete, und manchmal noch eine
          Maklergebühr obendrauf. In umkämpften Märkten wie{" "}
          <Link href={`/${l}/cost-of-living/amsterdam-nl`}>Amsterdam</Link> können
          Vermieter von Mietern ohne lokale Vorgeschichte sogar noch mehr
          verlangen. Wissen Sie, wie Kautionen vor Ort geschützt sind, und lassen
          Sie sich stets eine unterschriebene Quittung geben, die den Betrag und
          die Bedingungen für die Rückzahlung nennt.
        </p>
        <h2>Lesen Sie den Vertrag, bevor Sie irgendetwas unterschreiben</h2>
        <p>
          Das Mietrecht variiert enorm. Prüfen Sie die Kündigungsfrist, wer für
          Reparaturen und Nebenkosten zahlt, ob Mieterhöhungen gedeckelt sind und
          was beim Auszug als &quot;normale Abnutzung&quot; gilt. Ist der Vertrag
          nur in der Landessprache, lassen Sie ihn übersetzen — etwas zu
          unterschreiben, das Sie nicht lesen können, ist der Beginn von
          Streitigkeiten. Liegt er nur als Foto oder PDF vor, macht ein Werkzeug
          wie{" "}
          <a href="https://ocrsnip.com/" target="_blank" rel="nofollow noopener">
            OCRSnip daraus Text
          </a>{" "}
          den Sie zuerst in einen Übersetzer einfügen können.
        </p>
        <h2>Maklergebühren und wie sie funktionieren</h2>
        <p>
          In manchen Ländern zahlt der Vermieter den Makler; in anderen der Mieter,
          manchmal eine volle Monatsmiete. Keines von beiden ist an sich Betrug —
          die Falle ist, vor der Besichtigung nicht zu wissen, was gilt. Fragen Sie
          von Anfang an, wer die Gebühr zahlt und was genau sie abdeckt.
        </p>
        <h2>Einen Mietbetrug erkennen</h2>
        <ul>
          <li>
            <strong>Der Preis ist zu gut</strong> — eine zentrale Wohnung weit
            unter dem Marktpreis in einer Stadt wie{" "}
            <Link href={`/${l}/cost-of-living/london-uk`}>London</Link> ist ein
            Köder, kein Glück.
          </li>
          <li>
            <strong>Sie können sie nicht besichtigen</strong> — der
            &quot;Eigentümer&quot; ist im Ausland und braucht eine Kaution, um sie
            zu reservieren. Zahlen Sie niemals für eine Wohnung, die Sie nicht
            gesehen haben, weder persönlich noch über einen vertrauenswürdigen
            Kontakt.
          </li>
          <li>
            <strong>Druck und Überweisungen</strong> — Dringlichkeit plus eine
            unumkehrbare Zahlungsmethode ist die klassische Kombination. Werden Sie
            langsamer.
          </li>
          <li>
            <strong>Kein schriftlicher Vertrag</strong> — wenn man sich sträubt,
            die Bedingungen schriftlich festzuhalten, gehen Sie weg.
          </li>
        </ul>
        <p>
          Sichern Sie sich, wann immer möglich, zuerst eine kurzfristige
          Unterkunft und unterschreiben Sie einen langen Mietvertrag erst, nachdem
          Sie die Wohnung besichtigt und den Vermieter getroffen haben. Die
          zusätzlichen zwei Wochen in einer Übergangswohnung kosten weniger als
          eine Kaution, die Sie nie zurückbekommen.
        </p>
      </>
    ),
  },
  "tax-breaks-for-new-residents": {
    title: "Steuervergünstigungen für Neuansässige: wie Sonderregelungen wirklich funktionieren",
    excerpt:
      "Mehrere Länder locken qualifizierte Zuwanderer mit steuerermäßigten Programmen. Sie können die Rechnung verändern — aber sie kommen mit Bedingungen, Fristen und einer begrenzten Haltbarkeit.",
    Body: ({ l }) => (
      <>
        <p>
          Um Talent und Remote-Einkommen anzuziehen, bieten einige Länder
          Neuankömmlingen einen befristeten Steuernachlass — manchmal einen
          drastischen. Diese Sonderregelungen können eine Umzugsentscheidung
          kippen, werden aber auch weithin missverstanden, und die Regeln ändern
          sich oft.
        </p>
        <h2>Was diese Regelungen tatsächlich bewirken</h2>
        <p>
          Die meisten funktionieren, indem sie einen Teil Ihres Einkommens für eine
          feste Anzahl von Jahren befreien oder ermäßigen. Portugal betrieb ein
          bekanntes Programm für Neuansässige; Italien hat große Befreiungen auf
          Einkommen für Menschen angeboten, die ihre Steueransässigkeit dorthin
          verlegen; andere gewähren Pauschalsätze oder Ausnahmen für
          ausländisches Einkommen. Der rote Faden: ein begrenztes Zeitfenster
          günstiger Behandlung, um Sie durch die Tür zu bekommen.
        </p>
        <h2>Die Bedingungen sind streng</h2>
        <p>
          Ein Nachlass, für den Sie sich nicht qualifizieren, ist nichts wert,
          lesen Sie also zuerst die Anspruchsvoraussetzungen. Typische Haken:
        </p>
        <ul>
          <li>
            <strong>Sie müssen wirklich neu sein</strong> — meist in den
            vorangegangenen 5–10 Jahren dort nicht steuerlich ansässig.
          </li>
          <li>
            <strong>Beruf oder Einkommensart zählt</strong> — manche Programme
            decken nur bestimmte qualifizierte Berufe, Renten oder Einkommen aus
            ausländischer Quelle ab.
          </li>
          <li>
            <strong>Sie müssen sich rechtzeitig anmelden</strong> — verpassen Sie
            das Antragsfenster nach dem Umzug, kann der Vorteil ganz entfallen.
          </li>
          <li>
            <strong>Sie läuft ab</strong> — diese sind befristet, oft 5–10 Jahre,
            danach gelten die normalen Sätze.
          </li>
        </ul>
        <h2>Die Vorbehalte, die niemand in die Broschüre schreibt</h2>
        <p>
          Regierungen ändern oder schließen diese Programme mit wenig Vorlauf, und
          eine Regelung, die heute großzügig ist, kann verschwunden sein, bevor Sie
          ankommen. Es kann auch einen Nachschlag zu Hause geben: Ihr früheres Land
          besteuert Sie vielleicht weiterhin, oder beim Wegzug fällt eine
          Wegzugssteuer an. Und ein niedriger Spitzensatz hilft nichts, wenn die
          Lebenshaltungskosten die Ersparnis auffressen.
        </p>
        <h2>Wie man sie in eine Entscheidung einbezieht</h2>
        <p>
          Behandeln Sie eine Sonderregelung als Bonus, nicht als das ganze Argument
          für einen Umzug. Vergleichen Sie zuerst die grundlegenden Kennzahlen —
          stellen Sie zwei Länder nebeneinander, zum Beispiel{" "}
          <Link href={`/${l}/compare-countries/portugal-vs-germany`}>
            Portugal vs. Deutschland
          </Link>{" "}
          — und durchstöbern Sie die wichtigsten Steuerkennzahlen auf unseren{" "}
          <Link href={`/${l}/countries`}>Länderseiten</Link>. Und weil diese Regeln
          technisch sind und sich häufig ändern, bestätigen Sie die aktuellen
          Bedingungen mit einem Steuerfachmann am Zielort. Nichts hiervon ist
          Steuerberatung.
        </p>
      </>
    ),
  },
};

export default de;
