/**
 * Deutsch – inhaltliche Vorlage (Briefing E). Struktur und Schlüssel gelten für alle Sprachen:
 * Der Typ Dict kommt von hier, TypeScript meldet fehlende Schlüssel in lb/fr/en.
 * Ton: „Sie“, freundlich, direkt, kurz. Keine Ausrufezeichen, keine Emojis.
 * {platzhalter} kommen aus der Datenquelle (Telefon, Zeiten, Zahlen) und sind im Admin nicht änderbar.
 * *Sternchen* = Betonung (nur bei home.oven.h2, Briefing C11 „Zu 7“).
 */

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  /** Verweis unter der Antwort (Briefing H5) */
  link?: 'order' | 'table';
  /** nur zeigen, wenn online bestellt werden kann (ordering.mode demo/live) */
  needsOnlineOrdering?: boolean;
}
export interface Step {
  title: string;
  text: string;
}
export interface LegalSection {
  id: string;
  h2: string;
  body: string[];
}
export interface Plural {
  zero: string;
  one: string;
  other: string;
}

const de = {
  meta: {
    siteName: 'La Belle Vallée',
    ogAlt: 'La Belle Vallée – Pizza aus dem Holzofen in Fouhren',
    preview: 'Vorschau',
    previewNote: 'Vorschau – offene Punkte sind markiert',
    openPointsToggle: 'Offene Punkte ein- oder ausblenden',
  },
  a11y: {
    skip: 'Zum Inhalt springen',
    newTab: '(öffnet in neuem Tab)',
    required: 'Pflichtfeld',
    optional: 'optional',
    breadcrumb: 'Sie sind hier',
  },
  nav: {
    tagline: 'Pizzeria in Fouhren',
    label: 'Hauptnavigation',
    home: 'La Belle Vallée – zur Startseite',
    menu: 'Speisekarte',
    order: 'Bestellen',
    table: 'Tisch anfragen',
    call: 'Anrufen',
    callAria: 'Anrufen: {phone}',
    open: 'Menü',
    close: 'Menü schließen',
    language: 'Sprache',
    hours: 'Öffnungszeiten',
  },
  footer: {
    tagline: 'Pizzeria-Restaurant mit Holzofen in Fouhren, bei Vianden.',
    navTitle: 'Seiten',
    addressTitle: 'Adresse',
    phoneTitle: 'Telefon',
    hoursTitle: 'Öffnungszeiten',
    languageTitle: 'Sprache',
    legalTitle: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    login: 'Login',
    credit: 'Website: {name}',
  },
  mobileBar: {
    label: 'Schnell bestellen',
    order: 'Online bestellen',
    call: 'Anrufen',
  },
  hours: {
    caption: 'Öffnungszeiten',
    day: 'Tag',
    times: 'Zeiten',
    restDay: 'Ruhetag',
    closed: 'geschlossen',
    and: 'und',
    span: '{from} bis {to}',
    today: 'heute',
    special: 'Sondertage',
    holidays: 'Betriebsferien',
    kitchen: 'Küchenschluss jeweils {min} Minuten vor Schluss.',
  },
  status: {
    open: 'Jetzt geöffnet, bis {time}.',
    later: 'Heute ab {time} geöffnet – der Ofen heizt schon vor.',
    restDay: 'Dienstag ist Ruhetag – für den Ofen auch.',
    closedNext: 'Jetzt geschlossen. Wieder geöffnet {day} ab {time}.',
    tomorrow: 'morgen',
    closedToday: 'Heute geschlossen.',
    fallback: 'Öffnungszeiten',
  },
  wait: {
    line: 'Gerade ca. {min}–{max} Minuten bis zur Abholung.',
    ahead: {
      zero: 'Keine Bestellung vor Ihnen',
      one: '{n} Bestellung vor Ihnen',
      other: '{n} Bestellungen vor Ihnen',
    } satisfies Plural,
    full: 'Der Ofen ist gerade voll. Bestellen Sie für {time} oder später – oder rufen Sie an.',
    closed: 'Online-Bestellungen wieder ab {day} {time}.',
    preorder: 'Sie können schon jetzt für später vorbestellen.',
    paused: 'Online-Bestellung kurz pausiert – rufen Sie an: {phone}.',
    unavailable: 'Wartezeit gerade nicht verfügbar – rufen Sie an: {phone}.',
    updated: 'aktualisiert vor {n} Sekunden',
    noscript: 'Wie viele Bestellungen vor Ihnen sind, sehen Sie beim Bestellen.',
    demo: 'Demo',
    title: 'Wartezeit',
  },
  home: {
    seo: {
      title: 'La Belle Vallée – Holzofenpizza in Fouhren bei Vianden',
      description:
        'Pizza aus dem handgemauerten Holzofen in Fouhren bei Vianden. Essen Sie in der Gaststube oder bestellen Sie online und sehen Sie, wann Ihre Pizza fertig ist.',
    },
    hero: {
      h1: 'Pizza aus dem *Holzofen,* in Fouhren.',
      lead: 'Jede Pizza kommt bei uns in den handgemauerten Holzofen. Essen Sie in der Gaststube oder auf der Terrasse – oder bestellen Sie online und sehen Sie, wann Ihre Pizza fertig ist.',
      photoAlt: 'Eine Pizza Margherita auf einem Holzbrett vor dem brennenden Holzofen',
    },
    today: {
      h2: 'Heute',
      pickup: 'Abholung online',
      order: 'Online bestellen',
      call: 'Anrufen: {phone}',
      note: 'Karte und bar · Zum Mitnehmen',
      soon: 'Online-Bestellung kommt bald. Bis dahin: rufen Sie an, {phone}.',
      menuLink: 'Speisekarte ansehen',
    },
    /** Laufband unter dem Hero: nur Angebot und bestätigte Merkmale, keine Zeiten (die kommen aus der Datenquelle) */
    ticker: ['Pizza aus dem Holzofen', 'Pasta und Lasagne', 'Zum Mitnehmen', 'Karte und bar', 'Hunde dürfen mit rein', 'Kleine Terrasse'],
    offer: {
      h2: 'Was es bei uns gibt',
      pizza: { title: 'Pizza aus dem Holzofen', text: 'Margherita, Capricciosa, Scampi, Vegetarienne und mehr – Sonderwünsche macht der Chef, wenn es geht.' },
      pasta: { title: 'Pasta und Lasagne', text: 'Lasagne und weitere Pasta – alle Gerichte mit ihren Allergenen auf der Speisekarte.' },
      pastaAlt: 'Ein Teller Lasagne mit Basilikum, dahinter die Auflaufform',
      room: { title: 'Essen in der Gaststube', text: 'Mit dem Holzofen mitten im Raum und einer kleinen Terrasse für den Sommer. Hunde dürfen mit rein.' },
      roomAlt: 'Helle Holztische und -stühle in der Gaststube, hinten die Theke mit den Weinflaschen',
      takeaway: { title: 'Zum Mitnehmen' },
    },
    oven: {
      h2: '*Vier* Minuten im Holzofen.',
      text: 'So lange braucht eine Pizza in unserem Ofen, je nach Belag ein paar Sekunden mehr oder weniger. Der Ofen ist von Hand gemauert und wird mit Holz geheizt – deshalb bekommt der Rand seine Blasen und der Boden bleibt knusprig.',
      photoNote: 'Unser Holzofen',
      photoAlt: 'Der Holzofen der Gaststube, mit dunklen Steinplatten verkleidet: Feuer in der Öffnung, darunter das Brennholz',
    },
    menu: {
      h2: 'Aus der Speisekarte',
      link: 'Ganze Speisekarte ansehen',
    },
    howto: {
      h2: 'So bestellen Sie online.',
      steps: [
        { title: 'Pizzen aussuchen', text: 'Wählen Sie auf der Speisekarte, was Sie möchten. Sonderwünsche schreiben Sie direkt dazu.' },
        { title: 'Bezahlen', text: 'Sie bezahlen direkt beim Bestellen. Dann reiht sich Ihre Bestellung ein.' },
        { title: 'Zusehen und abholen', text: 'Auf Ihrem Handy sehen Sie, wie viele Bestellungen noch vor Ihnen sind und wann Ihre Pizza fertig ist.' },
      ] as Step[],
      note: 'Online gibt es nur Abholung. Liefern tun wir nicht. [UNBESTÄTIGT — Lieferung wird mit dem Kunden geklärt]',
      cta: 'Online bestellen',
      drawingTitle: 'Ofenbogen, in den drei Bestellungen nacheinander hineinrollen',
    },
    family: {
      h2: 'Beim Vito',
      text: '[FEHLT — wer ist wer, seit wann, nicht erfinden]',
      people: ['[FEHLT — Namen mit Rolle]'],
      photoAlt: 'Der Pizzabäcker knetet an der Arbeitsfläche den Teig, daneben der Holzofen mit Glut und darunter das Brennholz',
      photoMissing: '[FEHLT] Foto der Familie oder des Chefs am Ofen – nur echtes Foto, kein Stock',
    },
    room: {
      h2: 'Gaststube und Terrasse',
      inside: 'Natursteinwand, helle Holzstühle und mittendrin der Holzofen mit offenem Feuer.',
      terrace: 'Im Sommer sitzen Sie draußen auf unserer kleinen Terrasse.',
      advent: 'Die Gaststube ist geschmückt – kommen Sie vorbei.',
      insideAlt: 'Die Gaststube von La Belle Vallée: Natursteinwand, helle Holzstühle und hinten der Holzofen mit Feuer',
      terraceAlt: 'Die kleine Terrasse vor dem Restaurant',
      adventAlt: 'Die weihnachtlich geschmückte Gaststube',
      barAlt: 'Primitivo-Flaschen und kleine Trulli-Häuschen aus Apulien im Regal der Bar',
    },
    faq: {
      h2: 'Häufige Fragen',
      items: [
        {
          id: 'hours',
          q: 'Wann haben Sie geöffnet?',
          a: 'Mittwoch bis Montag von {lunch} und von {dinner}, dienstags ist Ruhetag. Betriebsferien und Feiertage stehen immer aktuell oben auf dieser Seite.',
        },
        {
          id: 'takeaway',
          q: 'Kann ich Pizza zum Mitnehmen bestellen?',
          a: 'Ja, online mit Bezahlung oder telefonisch unter {phone}. Online sehen Sie direkt, wann Ihre Pizza fertig ist.',
          link: 'order',
          needsOnlineOrdering: true,
        },
        {
          id: 'duration',
          q: 'Wie lange dauert eine Pizza zum Mitnehmen?',
          a: 'Im Ofen etwa vier Minuten – wie lange Sie insgesamt warten, hängt davon ab, wie viele Bestellungen vor Ihnen sind. Die Online-Bestellung zeigt Ihnen das vorher an.',
          link: 'order',
          needsOnlineOrdering: true,
        },
        {
          id: 'prepay',
          q: 'Warum muss ich online direkt bezahlen?',
          a: 'Damit Ihre Pizza wirklich für Sie gebacken wird und niemand vergeblich wartet. Bezahlen können Sie mit Karte und den Zahlarten, die beim Bezahlen angezeigt werden.',
          needsOnlineOrdering: true,
        },
        {
          id: 'wishes',
          q: 'Kann ich Sonderwünsche angeben?',
          a: 'Ja, schreiben Sie sie bei der Bestellung zur Pizza dazu oder sagen Sie es beim Bestellen am Tisch. Was geht, macht der Chef.',
        },
        { id: 'card', q: 'Kann ich mit Karte bezahlen?', a: 'Ja, im Restaurant zahlen Sie mit Karte oder bar.' },
        { id: 'dog', q: 'Darf mein Hund mit?', a: 'Ja, Hunde dürfen mit rein.' },
        {
          id: 'veggie',
          q: 'Gibt es vegetarische Pizza?',
          a: 'Ja, zum Beispiel die Vegetarienne. Auf der Speisekarte sind alle vegetarischen Gerichte gekennzeichnet.',
        },
        { id: 'delivery', q: 'Liefern Sie auch?', a: 'Nein, im Moment gibt es nur Abholung.' },
        {
          id: 'group',
          q: 'Kann ich für eine Gruppe reservieren?',
          a: 'Ja, über das Formular „Tisch anfragen“ oder telefonisch. Ab 12 Personen rufen Sie uns bitte an.',
          link: 'table',
        },
      ] as FaqItem[],
      linkOrder: 'Pizza online bestellen',
      linkTable: 'Tisch anfragen',
      more: 'Ihre Frage ist nicht dabei? Rufen Sie an: {phone}.',
    },
    contact: {
      h2: 'Kontakt und Öffnungszeiten',
      addressTitle: 'Adresse',
      directions: 'Weg zu uns',
      mapAlt: 'Lageskizze: La Belle Vallée in Fouhren, zwischen Vianden im Norden und Diekirch im Süden',
      mapLink: 'Karte in Google Maps öffnen',
      mapLoad: 'Google Maps hier anzeigen',
      mapConsent: 'Erst mit diesem Knopf lädt die Karte von Google; dabei erhält Google Ihre IP-Adresse. {privacyLink}',
      mapPrivacy: 'Datenschutz',
      mapFrameTitle: 'Google Maps: La Belle Vallée in Fouhren',
      phoneTitle: 'Telefon',
      hoursTitle: 'Öffnungszeiten',
      dogs: 'Hunde dürfen mit rein.',
      formTitle: 'Tisch anfragen',
    },
  },
  menu: {
    seo: {
      title: 'Speisekarte mit Pizza und Pasta – Fouhren | La Belle Vallée',
      description:
        'Alle Pizzen aus dem Holzofen, Pasta, Desserts und Getränke mit Preisen und Allergenen. Pizzeria La Belle Vallée in Fouhren bei Vianden, dienstags Ruhetag.',
    },
    h1: 'Unsere *Karte*',
    lead: 'Pizza aus dem Holzofen, Pasta und mehr. Allergene stehen bei jedem Gericht.',
    orderCta: 'Diese Pizzen online bestellen',
    categoriesNav: 'Kategorien der Speisekarte',
    example: 'Beispiel',
    examplePrice: 'Beispielpreis',
    exampleNotice: 'Beispieldaten: Die echte Karte mit Preisen, Belägen und Allergenen liefert der Kunde. Sie erscheinen auf der Live-Website nicht.',
    descriptionMissing: '[FEHLT — Belag laut Karte]',
    allergensLabel: 'Allergene',
    allergensMissing: '[FEHLT — Allergene laut Karte]',
    bothMissing: '[FEHLT — Belag und Allergene laut Karte]',
    allergensNone: 'keine der 14 Allergene',
    allergensTitle: 'Allergene erklärt',
    allergensIntro: 'Die Ziffern hinter jedem Gericht stehen für diese Allergene:',
    soldOut: 'heute ausverkauft',
    priceLabel: 'Preis',
    photoAlt: 'Eine Pizza mit Tomaten und Rosmarin auf einem Holzbrett',
    plateAlt: 'Ein Teller Lasagne mit frischem Basilikum',
    features: {
      vegetarian: 'vegetarisch',
      vegan: 'vegan',
      spicy: 'scharf',
      houseSpecial: 'Hausspezialität',
    },
    allergens: {
      a1: 'Glutenhaltiges Getreide',
      a2: 'Krebstiere',
      a3: 'Eier',
      a4: 'Fische',
      a5: 'Erdnüsse',
      a6: 'Soja',
      a7: 'Milch (einschließlich Laktose)',
      a8: 'Schalenfrüchte (Nüsse)',
      a9: 'Sellerie',
      a10: 'Senf',
      a11: 'Sesam',
      a12: 'Schwefeldioxid und Sulfite',
      a13: 'Lupinen',
      a14: 'Weichtiere',
    },
  },
  order: {
    seo: {
      title: 'Pizza online bestellen, abholen – Fouhren | La Belle Vallée',
      description:
        'Bestellen und bezahlen Sie Ihre Pizza online und sehen Sie live, wie viele Bestellungen vor Ihnen sind. Abholung in Fouhren bei Vianden, Telefon 83 44 13.',
    },
    h1: 'Pizza online *bestellen* und abholen',
    soon: 'Online-Bestellung kommt bald. Bis dahin: rufen Sie an, {phone}.',
    soonMenu: 'Hier ist schon einmal unsere Karte.',
    paused: 'Online-Bestellung kurz pausiert – rufen Sie an: {phone}.',
    stepsLabel: 'Bestellschritte',
    steps: {
      choose: 'Pizzen aussuchen',
      cart: 'Warenkorb und Abholzeit',
      details: 'Ihre Angaben',
      pay: 'Bezahlen',
    },
    stepCurrent: '(aktueller Schritt)',
    stepDone: '(erledigt)',
    demoOpen: 'Vorführung: so tun, als wäre gerade geöffnet',
    choose: {
      more: '{name}: eine mehr',
      less: '{name}: eine weniger',
      qty: 'Anzahl {name}',
      wish: 'Sonderwunsch',
      wishFor: 'Sonderwunsch zu {name}',
      wishHint: 'Ohne Zwiebeln, extra scharf, halb-halb? Schreiben Sie es dazu. Was geht, macht der Chef.',
      allergensLink: 'Allergene erklärt',
      soldOut: 'heute ausverkauft',
      notOrderable: 'nur im Restaurant',
    },
    cart: {
      view: 'Bestellung ansehen',
      empty: 'Noch nichts ausgewählt.',
      total: 'Summe',
      pickup: 'Abholzeit',
      asap: 'So schnell wie möglich (ca. {min} Min.)',
      later: 'Später',
      time: 'Uhrzeit',
      timeChoose: 'Uhrzeit wählen',
      asapLocked: 'Gerade nicht möglich: Der Ofen ist voll.',
      max: 'Für mehr als {max} Pizzen rufen Sie uns bitte an: {phone}.',
      remove: '{name} entfernen',
      noSlots: 'Heute sind keine Abholzeiten mehr frei.',
    },
    details: {
      firstName: 'Vorname',
      firstNameHint: 'So rufen wir Sie an der Theke auf.',
      phone: 'Telefon',
      phoneHint: 'Falls etwas mit Ihrer Bestellung ist.',
      email: 'E-Mail',
      emailHint: 'Dorthin schicken wir den Link zu Ihrem Platz am Ofen.',
      consent: 'Ich bin einverstanden, dass La Belle Vallée meine Angaben für diese Bestellung verarbeitet. Mehr in der {privacy}.',
      privacyLink: 'Datenschutzerklärung',
      terms: '[FEHLT — Phase 2] Zustimmung zu den Bestellbedingungen',
    },
    buttons: {
      toCart: 'Weiter zur Abholzeit',
      toDetails: 'Weiter zu Ihren Angaben',
      pay: 'Jetzt bezahlen',
      back: 'Zurück',
      busy: 'Einen Moment …',
    },
    bar: {
      zero: 'Noch keine Pizza',
      one: '{n} Pizza · {sum}',
      other: '{n} Pizzen · {sum}',
    } satisfies Plural,
    errors: {
      summary: 'Bitte prüfen Sie die markierten Felder:',
      empty: 'Wählen Sie mindestens ein Gericht aus.',
      tooMany: 'Für mehr als {max} Pizzen rufen Sie uns bitte an: {phone}.',
      time: 'Bitte wählen Sie eine Abholzeit.',
      firstName: 'Bitte geben Sie Ihren Vornamen an.',
      phone: 'Bitte geben Sie eine Telefonnummer an, unter der wir Sie erreichen, z. B. 621 123 456.',
      email: 'Bitte geben Sie eine E-Mail-Adresse wie name@beispiel.lu an.',
      consent: 'Bitte bestätigen Sie die Einwilligung, damit wir Ihre Bestellung annehmen können.',
      wishTooLong: 'Der Sonderwunsch darf höchstens 120 Zeichen lang sein.',
    },
    photoAlt: 'Eine Pizza Margherita mit Basilikum, daneben ein Pizzaschneider',
  },
  pay: {
    seo: {
      title: 'Demo-Zahlung – Online-Bestellung | La Belle Vallée Fouhren',
      description:
        'Vorschau der Online-Bestellung von La Belle Vallée in Fouhren: Hier wird die Zahlung nur simuliert, es wird nichts bezahlt und nichts gebacken. Nur in der Vorschau.',
    },
    h1: 'Demo-*Zahlung*',
    note: 'Demo – es wird nichts bezahlt.',
    summary: 'Ihre Bestellung',
    pickup: 'Abholung',
    asap: 'so schnell wie möglich',
    total: 'Summe',
    success: 'Zahlung erfolgreich simulieren',
    fail: 'Zahlung fehlschlagen lassen',
    cancel: 'Abbrechen',
    failed: 'Die Zahlung hat nicht geklappt. Es wurde nichts abgebucht. Versuchen Sie es noch einmal oder rufen Sie an: {phone}.',
    missing: 'Hier ist gerade keine offene Bestellung.',
    missingLink: 'Zur Bestellung',
  },
  orderStatus: {
    seo: {
      title: 'Ihr Platz am Ofen – Bestellstatus | La Belle Vallée Fouhren',
      description:
        'Sehen Sie live, wie viele Bestellungen vor Ihnen sind und wann Ihre Pizza fertig ist. Bestellstatus der Pizzeria La Belle Vallée in Fouhren bei Vianden.',
    },
    h1: 'Ihr Platz am Ofen',
    ahead: {
      zero: 'Vor Ihnen: keine Bestellung',
      one: 'Vor Ihnen: {n} Bestellung',
      other: 'Vor Ihnen: {n} Bestellungen',
    } satisfies Plural,
    baking: 'Ihre Pizza ist im Ofen.',
    ready: 'Fertig.',
    waitText: 'Ihre Pizza kommt in ca. {m} Minuten in den Ofen. Abholen gegen {time}.',
    bakingText: 'Gleich fertig. Abholen gegen {time}.',
    readyText: 'Ihre Bestellung {nr} wartet an der Theke auf Sie.',
    late: 'Es dauert etwas länger. Wir sind dran.',
    stagesLabel: 'Stand Ihrer Bestellung',
    stages: {
      paid: 'Bezahlt',
      waiting: 'Wartet',
      baking: 'Im Ofen',
      ready: 'Abholbereit',
    },
    stageDone: 'erledigt',
    stageNow: 'jetzt',
    orderNr: 'Bestellnummer',
    items: 'Ihre Bestellung',
    wish: 'Sonderwunsch',
    total: 'Summe',
    pickupTitle: 'Abholung',
    address: 'Adresse',
    directions: 'Weg zu uns',
    problem: 'Etwas stimmt nicht? Rufen Sie an: {phone}.',
    refresh: 'Diese Seite aktualisiert sich alle 20 Sekunden.',
    ovenTitle: 'Der Ofen mit den Bestellungen davor',
    ovenDesc: 'Im Ofen: {inOven}. Davor warten {ahead} Bestellungen, dann Ihre.',
    noOrder: 'Hier sehen Sie Ihren Platz am Ofen, sobald Sie online bestellt haben.',
    noOrderLink: 'Online bestellen',
    sample: 'Beispiel einer Schlange',
    demoBar: {
      label: 'Vorführleiste',
      badge: 'Demo',
      next: 'Nächste Bestellung fertig',
      forward: 'Zeit vorspulen (+5 Min.)',
      insert: 'Neue Bestellung vor mir',
      reset: 'Zurücksetzen',
      speed: 'Demo-Zeit: 1 Minute = 3 Sekunden',
      realtime: 'Echtzeit',
    },
  },
  table: {
    seo: {
      title: 'Tisch anfragen – Pizzeria in Fouhren | La Belle Vallée',
      description:
        'Fragen Sie einen Tisch in unserer Gaststube oder auf der Terrasse in Fouhren an. Wir rufen Sie zur Bestätigung an. Mittwoch bis Montag mittags und abends.',
    },
    h1: 'Einen *Tisch* anfragen',
    intro: 'Sagen Sie uns, wann Sie kommen möchten und mit wie vielen Personen. Wir rufen Sie zur Bestätigung an.',
    menuLink: 'Vorab die Karte ansehen',
    form: {
      date: 'Datum',
      dateError: 'Wählen Sie einen Tag, an dem wir geöffnet haben – dienstags ist Ruhetag.',
      time: 'Uhrzeit',
      timeChoose: 'Uhrzeit wählen',
      timeLunch: 'Mittag',
      timeDinner: 'Abend',
      timeError: 'Bitte wählen Sie eine Uhrzeit.',
      persons: 'Personen',
      personsHint: 'Für Gruppen ab 12 Personen rufen Sie uns bitte an: {phone}.',
      personsError: 'Bitte geben Sie 1 bis 30 Personen an.',
      name: 'Name',
      nameError: 'Bitte geben Sie Ihren Namen an.',
      phone: 'Telefon',
      phoneHint: 'Wir rufen Sie zur Bestätigung an.',
      phoneError: 'Bitte geben Sie eine Telefonnummer an, unter der wir Sie erreichen, z. B. 621 123 456.',
      email: 'E-Mail',
      emailError: 'Bitte geben Sie eine E-Mail-Adresse wie name@beispiel.lu an.',
      note: 'Bemerkung',
      noteHint: 'Zum Beispiel: Kinderstuhl, Hund, Geburtstag.',
      consent: 'Ich bin einverstanden, dass La Belle Vallée meine Angaben verarbeitet, um meine Tischanfrage zu beantworten. Mehr in der {privacy}.',
      consentError: 'Bitte bestätigen Sie die Einwilligung, damit wir Ihre Anfrage bearbeiten können.',
      privacyLink: 'Datenschutzerklärung',
      submit: 'Tisch anfragen',
      sending: 'Anfrage wird gesendet …',
      errorSummary: 'Bitte prüfen Sie die markierten Felder:',
      failed: 'Die Anfrage konnte gerade nicht gesendet werden. Ihre Angaben bleiben stehen. Rufen Sie uns an: {phone}.',
      honeypot: 'Dieses Feld bitte leer lassen.',
      closedDay: 'geschlossen',
    },
  },
  tableThanks: {
    seo: {
      title: 'Danke für Ihre Tischanfrage – La Belle Vallée in Fouhren',
      description:
        'Ihre Tischanfrage bei La Belle Vallée in Fouhren ist angekommen. Wir rufen Sie an und bestätigen den Tisch, meist am selben Tag. Eilt es? Telefon 83 44 13.',
    },
    h1: 'Ihre Anfrage ist *angekommen.*',
    text: 'Wir rufen Sie unter {guestPhone} an und bestätigen den Tisch – meist am selben Tag. Eilt es? Rufen Sie uns an: {phone}.',
    textNoPhone: 'Wir rufen Sie an und bestätigen den Tisch – meist am selben Tag. Eilt es? Rufen Sie uns an: {phone}.',
    demo: 'Demo – es wurde nichts verschickt.',
    home: 'Zur Startseite',
    menu: 'Zur Speisekarte',
  },
  imprint: {
    seo: {
      title: 'Impressum – Fouhren | La Belle Vallée Pizzeria-Restaurant',
      description:
        'Impressum des Pizzeria-Restaurants La Belle Vallée in Fouhren: Firmenname, Adresse, Telefon, Handelsregister und Mehrwertsteuernummer auf einen Blick.',
    },
    h1: '*Impressum*',
    provider: 'Anbieter',
    legalForm: 'Rechtsform',
    seat: 'Sitz',
    phone: 'Telefon',
    email: 'E-Mail',
    rcs: 'Handels- und Firmenregister (RCS Luxembourg)',
    vat: 'Mehrwertsteuer-Identifikationsnummer',
    permit: 'Niederlassungsgenehmigung',
    permitAuthority: 'erteilt durch das Ministerium für Mittelstand (Guichet.lu)',
    representedBy: 'Vertreten durch',
    hosting: 'Hosting',
    hostingText: 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (Rechenzentren in der EU)',
    design: 'Konzeption und Umsetzung',
    photos: 'Bildnachweise',
    photosText: 'Fotos der Gaststube und der Bar: © La Belle Vallée Sàrl. Die übrigen Fotos sind Stockfotos von Unsplash (Unsplash-Lizenz) und werden durch eigene Fotos ersetzt.',
    copyright: 'Urheberrecht',
    copyrightText: 'Alle Inhalte dieser Website sind urheberrechtlich geschützt. Jede Vervielfältigung ohne vorherige Zustimmung ist untersagt.',
  },
  privacy: {
    seo: {
      title: 'Datenschutzerklärung – Fouhren | La Belle Vallée Pizzeria',
      description:
        'Wie La Belle Vallée in Fouhren Ihre Daten bei Tischanfragen und Online-Bestellungen verarbeitet, wer mitverarbeitet und welche Rechte Sie nach der DSGVO haben.',
    },
    h1: '*Datenschutzerklärung*',
    updated: 'Stand: {date}',
    sections: [
      {
        id: 'controller',
        h2: 'Verantwortlicher',
        body: [
          'Verantwortlich für die Verarbeitung Ihrer Daten auf dieser Website ist {company}, {address}, Telefon {phone}, E-Mail {email}.',
          'Einen Datenschutzbeauftragten haben wir nicht benannt, weil wir dazu nicht verpflichtet sind. Bei Fragen zum Datenschutz erreichen Sie uns unter den Kontaktdaten oben.',
        ],
      },
      {
        id: 'visit',
        h2: 'Beim Besuch der Website',
        body: [
          'Wenn Sie diese Website aufrufen, verarbeitet unser Hosting-Anbieter Cloudflare technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem. Das ist nötig, um die Seiten auszuliefern und vor Angriffen zu schützen (Art. 6 Abs. 1 lit. f DSGVO, berechtigtes Interesse an einer sicheren, funktionierenden Website). Die Protokolle werden nach kurzer Zeit automatisch gelöscht.',
          'Wir setzen für Besucher keine Cookies und keine Analyse- oder Werbedienste ein. Schriften und Bilder liegen auf unserem eigenen Server; beim Aufruf werden keine Daten an Google oder andere Dritte übertragen.',
          'Die Karte auf der Startseite ist zunächst ein Bild von unserem Server. Erst wenn Sie auf „Google Maps hier anzeigen“ tippen, lädt die Seite die Karte von Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland); dabei erhält Google Ihre IP-Adresse und technische Angaben zu Ihrem Browser und kann Cookies setzen. Rechtsgrundlage ist Ihre Einwilligung durch diesen Klick (Art. 6 Abs. 1 lit. a DSGVO); sie gilt nur für diesen Seitenaufruf. Tippen Sie auf „Karte in Google Maps öffnen“ oder „Weg zu uns“, öffnet sich Google Maps in einem neuen Tab. In beiden Fällen gilt die Datenschutzerklärung von Google.',
        ],
      },
      {
        id: 'table',
        h2: 'Tischanfrage',
        body: [
          'Wenn Sie einen Tisch anfragen, verarbeiten wir Datum, Uhrzeit, Personenzahl, Ihren Namen, Ihre Telefonnummer und, wenn Sie sie angeben, Ihre E-Mail-Adresse und Ihre Bemerkung. Wir brauchen diese Angaben, um Sie zurückzurufen und den Tisch zu bestätigen (Art. 6 Abs. 1 lit. b DSGVO, Anbahnung eines Vertrags).',
          'Die Anfrage erreicht uns als E-Mail über einen Mailversand-Dienst mit Servern in der EU. {mailService}',
          'Wir löschen Tischanfragen spätestens 30 Tage nach dem angefragten Termin.',
        ],
      },
      {
        id: 'order',
        h2: 'Online-Bestellung',
        body: [
          'Wenn Sie online bestellen, verarbeiten wir Ihre Bestellung, Ihren Vornamen, Ihre Telefonnummer, Ihre E-Mail-Adresse und die gewünschte Abholzeit, um Ihre Bestellung zuzubereiten, Sie an der Theke aufzurufen und Ihnen den Link zum Bestellstatus zu schicken (Art. 6 Abs. 1 lit. b DSGVO, Vertrag).',
          'Auf der Statusseite sehen andere Gäste nie Ihren Namen, nur anonyme Scheiben für jede Bestellung.',
          '[FEHLT — Phase 2] Speicherort der Bestellungen, Speicherdauer und gesetzliche Aufbewahrung (Buchhaltung) werden ergänzt, sobald die Online-Bestellung startet.',
        ],
      },
      {
        id: 'payment',
        h2: 'Zahlung',
        body: [
          '[FEHLT — Phase 2] Zahlungsanbieter, verarbeitete Daten und Rechtsgrundlage werden ergänzt, sobald die Online-Bestellung startet. Kartendaten erreichen uns nie; sie gehen direkt an den Zahlungsanbieter.',
        ],
      },
      {
        id: 'browser',
        h2: 'Speicher in Ihrem Browser',
        body: [
          'Während Sie bestellen, merkt sich Ihr Browser den Warenkorb und Ihren Platz am Ofen im Sitzungsspeicher (sessionStorage). Diese Daten bleiben auf Ihrem Gerät und verschwinden, wenn Sie den Tab schließen. Das ist technisch notwendig, damit die Bestellung funktioniert.',
        ],
      },
      {
        id: 'admin',
        h2: 'Verwaltung der Website',
        body: [
          'Die Inhalte dieser Website pflegen wir über einen geschützten Verwaltungsbereich. Für angemeldete Personen setzt er ein technisch notwendiges Sitzungs-Cookie. Texte, die wir dort ändern, werden auf Wunsch über einen Übersetzungsdienst in die anderen Sprachen übersetzt. {translateService} Besucherdaten werden dabei nicht übertragen.',
        ],
      },
      {
        id: 'recipients',
        h2: 'Empfänger und Übermittlung in Drittländer',
        body: [
          'Wir geben Ihre Daten nur an Dienstleister weiter, die sie in unserem Auftrag verarbeiten: Cloudflare (Hosting), den Mailversand-Dienst und später den Zahlungsanbieter. Mit allen bestehen Verträge zur Auftragsverarbeitung.',
          'Cloudflare, Inc. hat seinen Sitz in den USA und ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich gelten die Standardvertragsklauseln der EU-Kommission.',
        ],
      },
      {
        id: 'rights',
        h2: 'Ihre Rechte',
        body: [
          'Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung, auf Datenübertragbarkeit und auf Widerspruch gegen eine Verarbeitung aus berechtigtem Interesse. Eine Einwilligung können Sie jederzeit für die Zukunft widerrufen. Schreiben Sie uns oder rufen Sie an.',
          'Sie können sich bei der luxemburgischen Datenschutzbehörde beschweren: Commission nationale pour la protection des données (CNPD), 15, Boulevard du Jazz, L-4370 Belvaux, cnpd.public.lu.',
        ],
      },
      {
        id: 'misc',
        h2: 'Pflichtangaben, Entscheidungen, Sicherheit',
        body: [
          'Pflichtfelder sind markiert. Ohne sie können wir Ihre Anfrage oder Bestellung nicht bearbeiten. Es gibt keine automatisierten Entscheidungen und kein Profiling.',
          'Die Website ist nur verschlüsselt (HTTPS) erreichbar. Auf Anfragen und Bestellungen haben nur wir Zugriff.',
        ],
      },
    ] as LegalSection[],
    mailServiceMissing: '[FEHLT — Nave nennt den Mailversand-Dienst]',
    translateServiceMissing: '[FEHLT — Nave nennt den Übersetzungsdienst]',
    emailMissing: '[FEHLT — E-Mail-Adresse]',
  },
  orderTerms: {
    seo: {
      title: 'Bestellbedingungen – Online-Bestellung | La Belle Vallée',
      description:
        'Bestellbedingungen für die Online-Bestellung bei La Belle Vallée in Fouhren: Bestellung, Bezahlung, Abholung und Stornierung. Folgen mit dem Start der Online-Bestellung.',
    },
    h1: '*Bestellbedingungen*',
    text: '[FEHLT — Phase 2] Die Bestellbedingungen folgen, sobald Zahlungsanbieter und Abläufe feststehen.',
  },
  notFound: {
    seo: {
      title: 'Seite nicht gefunden – La Belle Vallée, Pizzeria in Fouhren',
      description:
        'Diese Seite gibt es bei La Belle Vallée nicht. Zur Speisekarte, zur Online-Bestellung oder zur Startseite der Pizzeria mit Holzofen in Fouhren bei Vianden.',
    },
    h1: 'Diese Seite ist uns vom Schieber gerutscht.',
    menu: 'Zur Speisekarte',
    order: 'Online bestellen',
    home: 'Zur Startseite',
  },
  admin: {
    building: 'Im Aufbau',
    back: 'Zurück zur Website',
  },
  seal: {
    rating: '{rating} von 5 bei Google',
    count: '{count} Bewertungen',
    asOf: 'Stand {date}',
  },
  photo: {
    missing: 'Foto folgt',
    stock: 'Stockfoto – wird durch ein eigenes Foto ersetzt',
    client: 'Foto des Restaurants (visitluxembourg) – Freigabe offen',
    stockShort: 'Stockfoto',
    clientShort: 'Freigabe offen',
    review: 'Foto eines Gastes aus den Google-Rezensionen – nur Vorschau, wird ersetzt',
    reviewShort: 'Nur Vorschau',
  },
};

export type Dict = typeof de;
export default de;
