import { stage2 } from './stage2.js';
import { CONTACT_PHONES } from '../contact.js';
import { lettercraft } from './lettercraft.js';

export const translations = {
  de: {
    stage2: stage2.de,
    lettercraft: lettercraft.de,
    nav: {
      solutions: 'Leistungen',
      technologies: 'Technologien',
      products: 'Produkte',
      about: 'Über uns',
      careers: 'Karriere',
      contact: 'Kontakt',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
      switchToEnglish: 'Zur englischen Version wechseln',
      switchToGerman: 'Zur deutschen Version wechseln',
    },

    hero: {
      headline: 'IT-Betreuung und Software\u00adentwicklung für Unternehmen',
      subheadline: 'Softwareentwicklung, KI und IT-Services für Unternehmen: Von unserem Standort Hagen aus arbeiten wir digital und vor Ort – in Europa und weltweit.',
      cta: 'Projekt besprechen',
      homeIntro: 'Wir betreuen Ihre IT und entwickeln Software, Websites und KI-Lösungen. Von Hagen aus arbeiten wir digital und direkt bei Ihnen vor Ort.',
      homeCta: 'Anfrage senden',
      supportCta: 'IT-Betreuung ansehen',
    },

    home: {
      company: 'Unternehmen',
      legal: 'Rechtliches',
      location: 'Hagen, Nordrhein-Westfalen',
      explore: 'Leistungen entdecken',
      introduction: 'Technologie mit Blick auf Ihr Geschäft.',
      technologiesTitle: 'Frameworks & Technologien',
      technologiesIntro: 'Wir wählen Technologien passend zu den Anforderungen Ihres Projekts – nicht nach einem starren Baukasten.',
      categories: ['Frontend & Web', 'Mobile', 'Backend & APIs', 'Datenbanken & Cloud', 'DevOps & Infrastruktur', 'E-Commerce & Plattformen'],
      roles: [
        ['Web-Anwendungen', 'Benutzeroberflächen', 'Interaktive Oberflächen', 'Web-Oberflächen', 'Typsichere Entwicklung', 'Templates für Webanwendungen'],
        ['iOS-Anwendungen', 'Android-Anwendungen', 'Plattformübergreifende Apps', 'Hybride Apps'],
        ['Serverseitige Anwendungen', 'Web-Backend', 'PHP-Anwendungen', 'Backend und Automatisierung', 'Flexible Datenschnittstellen'],
        ['Relationale Datenbank', 'Cloud-Dienste und Daten'],
        ['Containerisierung', 'Container-Orchestrierung'],
        ['Online-Shops', 'E-Commerce-Plattform', 'Videokonferenzen'],
      ],
    },

    careers: {
      title: 'Karriere bei InnoWare',
      intro: 'Schön, dass Sie sich für InnoWare IT Services interessieren.',
      openings: 'Offene Stellen',
      message: 'Aktuell haben wir keine offenen Stellen. Bitte schauen Sie regelmäßig auf dieser Seite vorbei.',
      contact: 'Allgemeine Anfrage senden',
    },
    serviceArea: {
      title: 'Zusammenarbeit ohne Grenzen',
      description: 'Von Hagen aus arbeiten wir mit Unternehmen online und vor Ort zusammen – in Europa und weltweit.',
    },
    map: {
      title: 'InnoWare IT Services auf Google Maps',
      note: 'Beim Laden der Karte werden Inhalte von Google abgerufen.',
      load: 'Karte laden',
    },
    deliveryFlow: {
      title: 'Von der Idee bis zum Einsatz',
      relatedService: 'Passende Leistung',
      technologies: 'Mögliche Technologien – je nach Projekt',
      stages: [
        { title: 'Beratung', description: 'Wir sprechen über Ihre Ziele, die Ausgangslage und die Aufgaben, bei denen Sie Unterstützung benötigen.' },
        { title: 'Konzept', description: 'Wir entwickeln ein passendes Konzept und stimmen Umfang und nächste Schritte mit Ihnen ab.' },
        { title: 'Entwicklung', description: 'Wir setzen die vereinbarten Maßnahmen um und berücksichtigen Ihr Feedback.' },
        { title: 'Launch', description: 'Wir stimmen die Bereitstellung ab und prüfen gemeinsam die nächsten Schritte.' },
        { title: 'Betreuung & Weiter\u00adentwicklung', description: 'Bei Bedarf besprechen wir Unterstützung, Pflege und sinnvolle nächste Schritte.' },
      ],
    },
    seo: {
      defaultTitle: 'InnoWare IT Services | Webentwicklung, IT-Support & Software',
      defaultDescription:
        'InnoWare IT Services aus Hagen entwickelt Websites, individuelle Software und KI-Lösungen und bietet IT-Services online und vor Ort.',
      defaultKeywords: ['InnoWare IT Services', 'Webentwicklung', 'digitale Lösungen', 'IT Services', 'KI Automatisierung', 'Softwareentwicklung'],
      primaryNavigation: 'Hauptnavigation',
      serviceTitleSuffix: 'InnoWare IT Services',
      productTitleSuffix: 'InnoWare Produkte',
      organization: {
        name: 'InnoWare IT Services',
        email: 'info@innoware-it.de',
        phone: CONTACT_PHONES,
        streetAddress: 'Brinkstraße 26',
        postalCode: '58097',
        addressLocality: 'Hagen',
        addressCountry: 'DE',
      },
      pages: {
        '/': {
          title: 'IT-Betreuung & Softwareentwicklung in Hagen | InnoWare IT Services',
          description: 'IT-Betreuung, IT-Support und Softwareentwicklung für Unternehmen. InnoWare IT Services aus Hagen: online und vor Ort.',
          keywords: ['Webentwicklung', 'IT-Support', 'Online-Software', 'KI-Lösungen', 'IT-Beratung'],
        },
        '/services': {
          title: 'IT-Leistungen | Software, IT-Support, KI & Beratung',
          description: 'Entdecken Sie fünf IT-Leistungen von InnoWare: Online-Software, IT-Support und Hardware, Webentwicklung, KI-Lösungen und IT-Beratung.',
          keywords: ['IT-Leistungen', 'Softwareentwicklung', 'IT-Support', 'Webentwicklung', 'KI-Beratung'],
        },
        '/products': {
          title: 'Digitale Produkte | SaaS Tools von InnoWare',
          description: 'Entdecken Sie digitale Produkte von InnoWare: moderne SaaS-Lösungen, Konfiguratoren und Tools für produktivere Geschäftsprozesse.',
          keywords: ['SaaS Produkte', 'digitale Produkte', 'Produktkonfigurator', 'Zeiterfassung Software'],
        },
        '/about': {
          title: 'Über InnoWare IT Services | Software & IT-Support',
          description: 'Erfahren Sie mehr über InnoWare IT Services und die Unterstützung bei Software, IT-Support und digitalen Vorhaben.',
          keywords: ['InnoWare', 'IT Agentur', 'digitale Produktentwicklung', 'Software Agentur'],
        },
        '/contact': {
          title: 'Kontakt für Software & IT | InnoWare aus Hagen',
          description: 'Kontaktieren Sie InnoWare aus Hagen für Softwareentwicklung, IT-Support, KI-Lösungen und IT-Beratung – online und vor Ort.',
          keywords: ['Kontakt IT Services', 'Webentwicklung Anfrage', 'Software Projekt', 'IT Beratung Kontakt'],
        },
        '/careers': {
          title: 'Karriere bei InnoWare IT Services in Hagen',
          description: 'Informationen zu offenen Stellen und Karrieremöglichkeiten bei InnoWare IT Services in Hagen.',
          keywords: ['Karriere InnoWare', 'Stellen Hagen'],
        },
        '/impressum': {
          title: 'Impressum | InnoWare IT Services',
          description: 'Impressum und Anbieterkennzeichnung von InnoWare IT Services, Inhaber Najibullah Abassi, Hagen.',
          keywords: ['InnoWare Impressum', 'Anbieterkennzeichnung'],
        },
        '/datenschutz': {
          title: 'Datenschutz | InnoWare IT Services',
          description: 'Datenschutzerklärung von InnoWare IT Services mit Informationen zu Hosting, Kontakt und Verarbeitung personenbezogener Daten.',
          keywords: ['InnoWare Datenschutz', 'Datenschutzerklärung'],
        },
      },
    },

    services: {
      title: 'Unsere Leistungen',
      subtitle: 'Praktische IT- und Digitallösungen für Ihren Geschäftsalltag.',
      viewDetails: 'Mehr erfahren',
      previewProblems: 'Was wir lösen',
      previewExamples: 'Mögliche Leistungen',

      saas: {
        name: 'Individuelle Online-Software',
        summary: 'Webbasierte Software, die zu Ihren Abläufen passt und online ohne klassische Installation genutzt wird.',
        seoTitle: 'SaaS-Entwicklung & Online-Software | InnoWare IT Services',
        seoDescription: 'InnoWare entwickelt individuelle SaaS-Lösungen und webbasierte Software, die Unternehmen online nutzen und an ihre Abläufe anpassen können.',
        seoKeywords: ['SaaS Entwicklung', 'individuelle Online-Software', 'webbasierte Software', 'Softwareentwicklung für Unternehmen'],
        hero: 'Individuelle Online-Software für Ihr Unternehmen',
        description: 'Wir entwickeln webbasierte Anwendungen, die über den Browser erreichbar sind. Ihre Mitarbeitenden oder Kunden können die Software online nutzen, ohne ein klassisches Desktop-Programm installieren zu müssen.',
        detail: {
          introTitle: 'Software, die zu Ihren Abläufen passt',
          intro: 'Wir konzipieren und entwickeln Online-Software für konkrete Geschäftsanforderungen. Dazu gehören Zugänge für unterschiedliche Nutzer, passende Funktionen und eine Grundlage, die bei Bedarf erweitert werden kann.',
          problems: 'Manuelle Arbeit, getrennte Werkzeuge oder Standardsoftware, die nicht zu Ihren Abläufen passt, kosten Zeit und erschweren den Überblick.',
          examples: 'Kunden- und Buchungsportale, interne Arbeitswerkzeuge sowie webbasierte Plattformen mit Benutzerkonten und optionalen Abonnements.',
        },
        features: [
          'Benutzerkonten und Zugriffsrechte',
          'Online-Nutzung über den Browser',
          'Funktionen passend zu Ihren Abläufen',
          'Optionale Abonnements und Bezahlmodelle',
          'Anbindung an geeignete bestehende Systeme',
          'Übersichten und Auswertungen',
        ],
        process: 'Unser Entwicklungsprozess',
        processIntro:
          'Wir planen die Anwendung anhand Ihrer Ziele und setzen sie in nachvollziehbaren Schritten um. So entsteht Online-Software, die zu Ihrem Geschäftsmodell und den Aufgaben Ihrer Nutzer passt.',
        processSteps: [
          {
            title: 'Bedarf und Nutzer klären',
            description: 'Wir besprechen, wer die Software nutzen soll und welche Aufgaben sie unterstützen muss.',
          },
          {
            title: 'Funktionen und Zugänge planen',
            description: 'Wir legen fest, welche Bereiche und Nutzerzugänge gebraucht werden und wie die Anwendung online erreichbar ist.',
          },
          {
            title: 'Schrittweise entwickeln',
            description: 'Wir setzen die vereinbarten Funktionen in überschaubaren Etappen um und beziehen Ihr Feedback ein.',
          },
          {
            title: 'Prüfen und absichern',
            description: 'Wir testen die Anwendung auf verschiedenen Geräten, prüfen Zugriffsrechte und achten auf den sorgfältigen Umgang mit Daten.',
          },
          {
            title: 'Veröffentlichen und weiterentwickeln',
            description: 'Wir stellen die Software online bereit und besprechen gewünschte Anpassungen und neue Funktionen.',
          },
        ],
      },

      webdev: {
        name: 'Websites & individuelle Software',
        summary: 'Moderne Websites und maßgeschneiderte Webanwendungen für Ihre Kunden und internen Abläufe.',
        seoTitle: 'Webentwicklung & Individualsoftware aus Hagen | InnoWare',
        seoDescription: 'InnoWare aus Hagen entwickelt Websites und individuelle Anwendungen für Unternehmen – online und vor Ort.',
        seoKeywords: ['Webentwicklung für Unternehmen', 'individuelle Software', 'Webanwendungen', 'Website erstellen lassen'],
        hero: 'Websites und Software nach Maß',
        description: 'Wir erstellen Websites und webbasierte Anwendungen, die Informationen verständlich vermitteln und konkrete Aufgaben erleichtern. Umfang und Funktionen richten sich nach Ihren Zielen und den Menschen, die die Lösung nutzen.',
        detail: {
          introTitle: 'Ein klarer digitaler Auftritt und passende Werkzeuge',
          intro: 'Von der Unternehmenswebsite bis zur individuellen Webanwendung planen und entwickeln wir digitale Lösungen, die sich an Ihren Anforderungen orientieren.',
          problems: 'Veraltete Websites, umständliche Abläufe oder fehlende digitale Werkzeuge machen es Kunden und Teams unnötig schwer.',
          examples: 'Unternehmenswebsites, individuelle Webanwendungen, Kundenportale und digitale Werkzeuge für wiederkehrende Aufgaben.',
        },
        features: [
          'Unternehmenswebsites',
          'Webanwendungen für konkrete Aufgaben',
          'Kunden- und Serviceportale',
          'Optimierung für Mobilgeräte',
          'Sichere Formulare und Nutzerbereiche',
          'Weiterentwicklung und technische Pflege',
        ],
        process: 'Unser Entwicklungsprozess',
        processIntro:
          'Zu Beginn klären wir, welche Aufgaben die Website oder Anwendung erfüllen soll. Danach planen, entwickeln und prüfen wir die Lösung gemeinsam mit Ihnen.',
        processSteps: [
          {
            title: 'Anforderungen schärfen',
            description: 'Wir übersetzen Ziele, Abläufe und Nutzerbedürfnisse in eine klare Produktstruktur. So entsteht Software, die nicht nur gut aussieht, sondern echte Arbeit erleichtert.',
          },
          {
            title: 'Aufbau und Funktionen festlegen',
            description: 'Wir planen die benötigten Seiten, Funktionen und Verbindungen zu bestehenden Werkzeugen.',
          },
          {
            title: 'Schrittweise umsetzen',
            description: 'Wir entwickeln die vereinbarten Funktionen in Etappen und zeigen Ihnen regelmäßig den aktuellen Stand.',
          },
          {
            title: 'Bedienung und Darstellung prüfen',
            description: 'Wir prüfen die Anwendung auf Computer und Smartphone und verbessern Verständlichkeit, Bedienung und Ladezeiten.',
          },
          {
            title: 'Veröffentlichen und pflegen',
            description: 'Wir stellen die Website oder Anwendung bereit und besprechen, welche Anpassungen als Nächstes sinnvoll sind.',
          },
        ],
      },

      ai: {
        name: 'KI-Lösungen & Chatbots',
        summary: 'Sinnvoll eingesetzte KI kann häufige Anfragen beantworten und wiederkehrende Aufgaben unterstützen.',
        seoTitle: 'KI-Lösungen & Chatbots für Unternehmen | InnoWare IT Services',
        seoDescription: 'InnoWare entwickelt KI-gestützte Chatbots und Automatisierungen, die in passende Geschäftsabläufe eingebunden werden.',
        seoKeywords: ['KI-Lösungen für Unternehmen', 'Chatbot Entwicklung', 'KI-Automatisierung', 'digitale Prozessautomatisierung'],
        hero: 'KI-Lösungen und Chatbots für Unternehmen',
        description: 'Wir prüfen gemeinsam, wo künstliche Intelligenz in Ihrem Arbeitsalltag hilfreich sein kann. Dazu können Chatbots und die Unterstützung wiederkehrender Aufgaben gehören.',
        detail: {
          introTitle: 'Wiederkehrende Aufgaben gezielt unterstützen',
          intro: 'Wir entwickeln KI-gestützte Funktionen und Chatbots passend zu einem klar abgegrenzten Anwendungsfall und stimmen ihre Einbindung auf Ihre bestehenden Abläufe ab.',
          problems: 'Häufige Standardanfragen und wiederkehrende manuelle Schritte binden Zeit, die an anderer Stelle fehlt.',
          examples: 'Chatbots für häufige Fragen, Unterstützung bei der Suche nach Informationen und Automatisierung klar definierter Arbeitsschritte.',
        },
        features: [
          'Chatbots für häufige Fragen',
          'KI-gestützte Suche nach Informationen',
          'Unterstützung wiederkehrender Aufgaben',
          'Automatisierung klarer Arbeitsschritte',
          'Einbindung in bestehende Abläufe',
          'Prüfung und Verbesserung der Ergebnisse',
        ],
        process: 'Unser Entwicklungsprozess',
        processIntro:
          'Wir beginnen mit einer konkreten Aufgabe und prüfen, ob KI dabei tatsächlich helfen kann. Anschließend testen wir eine passende Lösung und stimmen ihre Einbindung mit Ihnen ab.',
        processSteps: [
          {
            title: 'Aufgabe auswählen',
            description: 'Wir klären, welche wiederkehrende Aufgabe oder häufige Frage unterstützt werden soll und woran ein hilfreiches Ergebnis erkennbar ist.',
          },
          {
            title: 'Vorhandene Informationen prüfen',
            description: 'Wir prüfen, welche Informationen und Programme bereits vorhanden sind und was für die geplante Lösung benötigt wird.',
          },
          {
            title: 'Erste Version testen',
            description: 'Wir erstellen eine einfache Version des Chatbots oder Ablaufs, damit Sie früh prüfen können, ob die Lösung hilfreich ist.',
          },
          {
            title: 'In den Arbeitsalltag einbinden',
            description: 'Wenn der Test überzeugt, stimmen wir ab, wie die Funktion in Ihre vorhandenen Programme und Abläufe eingebunden werden kann.',
          },
          {
            title: 'Ergebnisse prüfen und verbessern',
            description: 'Wir prüfen die Ergebnisse gemeinsam und passen Antworten oder Abläufe bei Bedarf an.',
          },
        ],
      },

      consulting: {
        name: 'IT-Beratung',
        summary: 'Verständliche Orientierung zu IT, Software und den nächsten sinnvollen Schritten.',
        seoTitle: 'IT-Beratung für Unternehmen | InnoWare aus Hagen',
        seoDescription: 'InnoWare aus Hagen berät Unternehmen zu IT-Strategie, Software und digitalen Abläufen – online und vor Ort.',
        seoKeywords: ['IT-Beratung für Unternehmen', 'IT-Strategie', 'Digitalisierung Beratung', 'IT-Prozessoptimierung'],
        hero: 'IT-Beratung mit klarem nächsten Schritt',
        description: 'Wir helfen Ihnen, Ihre IT-Situation einzuordnen, Optionen verständlich abzuwägen und Maßnahmen passend zu Ihren Zielen zu planen.',
        detail: {
          introTitle: 'Technische Entscheidungen verständlich treffen',
          intro: 'Gemeinsam betrachten wir Ihre Ziele, vorhandenen Werkzeuge und Arbeitsabläufe. Daraus leiten wir konkrete, nachvollziehbare nächste Schritte ab.',
          problems: 'Unklare Prioritäten, gewachsene Systeme und viele technische Optionen erschweren Entscheidungen und kosten Zeit.',
          examples: 'Bestandsaufnahme, Beratung bei Software- und Systemauswahl, Priorisierung von Digitalisierungsvorhaben und Begleitung bei der Umsetzung.',
        },
        features: [
          'Überblick über Ihre aktuelle IT',
          'Planung sinnvoller nächster Schritte',
          'Beratung zur Softwareauswahl',
          'Bewertung bestehender Systeme',
          'Begleitung bei Veränderungen',
          'Vereinfachung digitaler Abläufe',
        ],
        process: 'Unser Beratungsprozess',
        processIntro:
          'Wir verschaffen uns einen Überblick über Ihre IT und Ihre Ziele. Daraus entwickeln wir verständliche Empfehlungen, die sich nach Bedarf und Priorität ordnen lassen.',
        processSteps: [
          {
            title: 'Ausgangslage verstehen',
            description: 'Wir besprechen Ihre Arbeitsabläufe, vorhandenen Programme und aktuellen Herausforderungen.',
          },
          {
            title: 'Nächste Schritte festlegen',
            description: 'Wir ordnen mögliche Maßnahmen nach Nutzen, Aufwand und Dringlichkeit und halten die nächsten Schritte fest.',
          },
          {
            title: 'Passende Lösungen auswählen',
            description: 'Wir vergleichen geeignete Programme und Systeme und prüfen, wie sie zu Ihren Anforderungen passen.',
          },
          {
            title: 'Bei der Umsetzung unterstützen',
            description: 'Bei Bedarf unterstützen wir Sie dabei, die vereinbarten Maßnahmen in den Arbeitsalltag zu übernehmen.',
          },
          {
            title: 'Ergebnis gemeinsam prüfen',
            description: 'Wir prüfen, was sich verbessert hat und welche weiteren Schritte für Ihr Unternehmen sinnvoll sind.',
          },
        ],
      },

      infrastructure: {
        name: 'IT-Support & Hardware',
        summary: 'Praktische Hilfe bei IT-Problemen sowie Unterstützung bei Auswahl und Einrichtung von Hardware.',
        seoTitle: 'IT-Betreuung für Unternehmen in Hagen | InnoWare IT Services',
        seoDescription: 'IT-Betreuung, IT-Support und Hardware für Unternehmen in Hagen und Umgebung: online und vor Ort. Jetzt unverbindlich anfragen.',
        seoKeywords: ['IT-Support für Unternehmen', 'IT Hilfe', 'Hardware für Unternehmen', 'IT Einrichtung', 'IT Infrastruktur'],
        hero: 'IT-Betreuung für Unternehmen',
        description: 'Wir betreuen die IT Ihres Unternehmens: von IT-Support und Fehlerbehebung über Hardware bis zur Beratung. Online per Fernwartung und bei Bedarf direkt bei Ihnen vor Ort.',
        careTitle: 'Was IT-Betreuung bei uns bedeutet',
        careText: 'Wir unterstützen Sie online und vor Ort bei IT-Fragen, helfen bei der Auswahl und Einrichtung von Hardware und beraten Sie zu Ihrer IT.',
        serviceArea: 'Online für Unternehmen überall, vor Ort in Hagen und Umgebung und nach Absprache auch darüber hinaus.',
        inquiryCta: 'Unverbindlich anfragen',
        detail: {
          introTitle: 'IT, auf die Ihr Team im Alltag angewiesen ist',
          intro: 'Wir helfen dabei, Arbeitsplätze und IT-Systeme passend zum Bedarf Ihres Unternehmens einzurichten und bei konkreten Problemen den nächsten Schritt zu finden.',
          problems: 'IT-Störungen unterbrechen die Arbeit. Unpassende oder schlecht eingerichtete Geräte erschweren alltägliche Aufgaben.',
          examples: 'Unterstützung bei IT-Problemen, Beratung zur Hardware-Auswahl, Einrichtung von Arbeitsplätzen sowie Hilfe bei Netzwerk und Datensicherung.',
        },
        features: [
          'IT-Unterstützung nach Vereinbarung',
          'Beratung zur Hardware-Auswahl',
          'Einrichtung von Arbeitsplätzen',
          'Unterstützung bei Netzwerken',
          'Hilfe bei Datensicherung',
          'Pflege und Prüfung Ihrer IT-Umgebung',
        ],
        process: 'Unser Support-Prozess',
        processIntro:
          'Wir prüfen gemeinsam, welche Geräte und Programme Ihr Team nutzt und wo Unterstützung gebraucht wird. Danach stimmen wir passende Maßnahmen für Einrichtung und laufende Betreuung ab.',
        processSteps: [
          {
            title: 'Vorhandene IT prüfen',
            description: 'Wir sehen uns Ihre Geräte, Netzwerke und Programme an und besprechen, wobei Ihr Team Unterstützung benötigt.',
          },
          {
            title: 'Bedarf und Vorgehen abstimmen',
            description: 'Gemeinsam legen wir fest, welche Geräte eingerichtet oder ersetzt werden sollen und welche Unterstützung gebraucht wird.',
          },
          {
            title: 'Geräte und Zugänge einrichten',
            description: 'Wir richten Arbeitsplätze und Zugänge ein und berücksichtigen dabei Datenschutz und Datensicherung.',
          },
          {
            title: 'Bei Problemen helfen',
            description: 'Wenn ein IT-Problem auftritt, unterstützen wir Sie bei der Suche nach der Ursache und einer passenden Lösung.',
          },
          {
            title: 'IT regelmäßig überprüfen',
            description: 'Bei vereinbarter Betreuung prüfen wir den Zustand Ihrer IT und besprechen erkennbare Probleme und mögliche Verbesserungen.',
          },
        ],
      },
    },

    serviceDetail: {
      featuresTitle: 'Das können wir für Sie tun',
      processPlaceholder: 'Wir stimmen die nächsten Schritte auf Ihre Anforderungen und Ihr Projekt ab.',
    },

    products: {
      title: 'Unsere Produkte',
      featuresTitle: 'Funktionen & Highlights',
      priceTitle: 'Preis',
      pricePlaceholder: 'Preis auf Anfrage',
      badge: 'Premium-Softwareprodukt',
      homepageBadge: 'Produkt',
      homepageCta: 'Produkt ansehen',
      backToHome: 'Zurück zur Startseite',

      cta: {
        liveDemo: 'Live-Demo',
        viewPricing: 'Preise ansehen',
        contactUs: 'Kontakt aufnehmen',
      },

      video: {
        kicker: 'Produktvideo',
        title: 'Ein kurzer Überblick',
        subtitle: 'Platzhalter für ein späteres YouTube- oder Vimeo-Embed.',
        placeholderTitle: 'Video-Platzhalter',
        placeholderHint: 'Hier kann später ein YouTube/Vimeo iframe eingebettet werden.',
      },

      longDescription: {
        kicker: 'Details',
        title: 'Mehr als nur ein Tool',
        overviewTitle: 'Produktübersicht',
        benefitsTitle: 'Vorteile',
        useCasesTitle: 'Anwendungsfälle',
        detailsTitle: 'Detaillierte Erklärung',
      },

      features: {
        kicker: 'Funktionen',
        title: 'Alles, was Sie brauchen',
        subtitle: 'Eine Auswahl an Funktionen, die den Alltag spürbar einfacher machen.',
      },

      pricing: {
        kicker: 'Preise',
        title: 'Preise, die mit Ihnen wachsen',
        subtitle: 'Wählen Sie das passende Modell – flexibel, transparent und skalierbar.',
        featuredBadge: 'Beliebt',
        plans: [
          {
            name: 'Starter',
            description: 'Für kleine Teams und erste Schritte.',
            price: '€—',
            billingNote: 'monatlich · kündbar',
            features: ['Basis-Setup', 'E-Mail Support', 'Standard-Features'],
            cta: 'Angebot anfragen',
            featured: false,
          },
          {
            name: 'Business',
            description: 'Für wachsende Teams und höhere Ansprüche.',
            price: '€—',
            billingNote: 'monatlich · skalierbar',
            features: ['Alles aus Starter', 'Priorisierter Support', 'Erweiterte Features'],
            cta: 'Beratung anfragen',
            featured: true,
          },
          {
            name: 'Enterprise',
            description: 'Für Organisationen mit individuellen Anforderungen.',
            price: 'Auf Anfrage',
            billingNote: 'individuelles Angebot',
            features: ['Vereinbarte Serviceleistungen', 'Sicherheit & Datenschutz', 'Integrationen'],
            cta: 'Enterprise kontaktieren',
            featured: false,
          },
        ],
      },

      liveDemo: {
        kicker: 'Live-Demo',
        title: 'Jetzt ausprobieren',
        subtitle: 'Starten Sie die Demo und lernen Sie die wichtigsten Abläufe kennen.',
        cta: 'Live-Demo starten',
      },

      contactCta: {
        title: 'Bereit loszulegen?',
        subtitle: 'Lassen Sie uns über Ihre Anforderungen sprechen – wir beraten Sie gerne.',
        cta: 'Kontakt',
      },

      lettercraft3d: {
        name: 'LetterCraft 3D',
        tagline: 'Konfigurieren. Visualisieren. Bestellen.',
        description: 'Online-Konfigurator und Shop für 3D-Leuchtbuchstaben.',
        homepageHighlights: ['3D-Konfigurator', 'Online-Bestellung', 'Echtzeit-Vorschau'],
        seoKeywords: ['3D Produktkonfigurator', 'Leuchtbuchstaben Konfigurator', 'Online Shop', 'SaaS Produkt', 'Echtzeit Vorschau'],
        features: [
          '3D-Produktkonfigurator',
          'Online-Shop & Bestellprozess',
          'Material- und Größenoptionen',
          'Echtzeit-Vorschau',
        ],
        featureGrid: [
          { title: 'Echtzeit-Konfiguration', description: 'Änderungen sofort in der Vorschau sehen – schnell und intuitiv.' },
          { title: 'Shop & Bestellung', description: 'Ein integrierter Bestellprozess vom Entwurf bis zur Anfrage.' },
          { title: 'Optionen & Varianten', description: 'Materialien, Größen und Ausführungen flexibel auswählbar.' },
          { title: 'Klarer Ablauf', description: 'Vom Entwurf bis zur Bestellung in wenigen nachvollziehbaren Schritten.' },
          { title: 'Skalierbar', description: 'Optimiert für viele Produkte, Varianten und zukünftige Erweiterungen.' },
          { title: 'Einfache Bedienung', description: 'Eine übersichtliche Oberfläche, die die Konfiguration verständlich macht.' },
        ],
        longDescription: {
          summary: 'LetterCraft 3D verbindet Produktkonfiguration und Online-Shop in einer modernen Anwendung.',
          overview: [
            'LetterCraft 3D ist ein Konfigurator für 3D-Leuchtbuchstaben, der eine elegante Produktdarstellung mit einem klaren Bestellprozess verbindet.',
            'Der Konfigurator führt von der ersten Idee bis zur Bestellung durch einen klaren Ablauf.',
          ],
          benefits: [
            'Anfragen durch eine klare Konfiguration vorbereiten',
            'Kunden mit einer verständlichen Vorschau bei der Auswahl unterstützen',
            'Weniger Rückfragen dank eindeutiger Varianten',
            'Übersichtlichere Angaben für die weitere Bearbeitung',
          ],
          useCases: [
            'Leuchtwerbung & Beschilderung',
            'Innen- und Außenbranding',
            'Agenturen mit Produktkatalog',
            'B2B Bestellungen mit Varianten',
          ],
          details: [
            'Die Architektur ist so gedacht, dass neue Varianten, Materialien und Zusatzoptionen ohne UI-Brüche ergänzt werden können.',
            'Der Fokus liegt auf Klarheit, Performance und einem Design, das sich premium anfühlt.',
          ],
        },
      },

      ett: {
        name: 'ETT – Mitarbeiter Zeiterfassung',
        tagline: 'Arbeitszeiten und Teams an mehreren Standorten verwalten.',
        description: 'Digitale Zeiterfassung und Personalverwaltung für mehrere Standorte – ohne zusätzliche Geräte oder App-Installation.',
        homepageHighlights: ['QR-Code & PIN', 'Mehrere Standorte', 'Personalverwaltung'],
        seoKeywords: ['Zeiterfassung für Unternehmen', 'Personalverwaltung Software', 'digitale Arbeitszeiterfassung', 'Zeiterfassung mehrere Standorte'],
        landing: {
          cta: {
            requestDemo: 'Demo anfragen',
            contactUs: 'Kontakt aufnehmen',
            whatsapp: 'WhatsApp',
            getStarted: 'Jetzt starten',
          },
          hero: {
            badge: 'System für Zeiterfassung und Personalverwaltung',
            title: 'Mitarbeiter-Zeiterfassung ohne Hardware, ohne Aufwand',
            subtitle: 'Erfassen Sie Anwesenheit in allen Filialen per QR-Code und PIN. Ideal für Franchises, Einzelhandel und Teams mit mehreren Standorten.',
            supporting: 'Behalten Sie Arbeitszeiten und Teams zentral im Blick. Die Erfassung erfolgt ohne zusätzliche Geräte oder App-Installation.',
            dashboardLabel: 'Zentrale Übersicht',
            dashboardTitle: 'Alle Standorte im Blick',
            liveStatus: 'Anwesenheit erfasst · Export verfügbar',
            stats: [
              { value: '0€', label: 'Hardwarekosten' },
              { value: '15-200+', label: 'Mitarbeitende' },
              { value: 'QR + PIN', label: 'Keine App nötig' },
              { value: 'Multi', label: 'Für mehrere Filialen' },
            ],
          },
          howItWorks: {
            kicker: 'So funktioniert ETT',
            title: 'Von der Filiale zur zentralen Übersicht',
            subtitle: 'ETT ist bewusst einfach aufgebaut: keine Geräte, keine App-Pflicht, keine komplizierte Einrichtung. Jeder Standort bekommt seinen QR-Code und Ihr Team kann sofort starten.',
            steps: [
              { title: 'QR-Code pro Filiale drucken', description: 'Jeder Standort erhält einen eindeutigen QR-Code. Sie drucken ihn aus und platzieren ihn dort, wo Mitarbeiter starten.' },
              { title: 'Mitarbeitende scannen den Code und geben ihre PIN ein', description: 'Die Anmeldung erfolgt über ein vorhandenes Smartphone oder Tablet. Eine zusätzliche App oder Hardware ist nicht erforderlich.' },
              { title: 'Sofort ein- und ausstempeln', description: 'Arbeitsbeginn und Arbeitsende werden direkt erfasst. Fehler durch manuelle Listen werden deutlich reduziert.' },
              { title: 'Verantwortliche prüfen und exportieren Daten', description: 'Berechtigte Personen sehen Arbeitszeiten, Abwesenheiten und Auswertungen zentral und können Daten für die Abrechnung exportieren.' },
            ],
          },
          audience: {
            kicker: 'Für wen ist ETT?',
            title: 'Für Unternehmen mit mehreren Teams und Standorten',
            subtitle: 'ETT bündelt Arbeitszeitdaten und Personalinformationen, wenn Mitarbeitende an verschiedenen Standorten arbeiten.',
            statement: 'Ideal für Unternehmen mit 15 bis 200+ Mitarbeitern an mehreren Standorten.',
            items: [
              'Franchise-Unternehmen',
              'Einzelhandelsketten & Supermärkte',
              'Bauunternehmen',
              'Wettbüros, Kioske & Filialbetriebe',
              'Restaurants & Hospitality',
              'Logistik & Außendienst-Teams',
            ],
          },
          features: {
            kicker: 'Funktionen',
            title: 'Zeiterfassung, Personalverwaltung und Auswertungen in einem System',
            subtitle: 'ETT bündelt Arbeitszeitdaten und Personalinformationen an einer Stelle und hilft, manuelle Listen und getrennte Werkzeuge zu reduzieren.',
            items: [
              { title: 'Mehrere Filialen verwalten', description: 'Organisieren Sie Standorte, Teams und Filialen zentral in einer klaren Übersicht.' },
              { title: 'Mitarbeiterdaten verwalten', description: 'Mitarbeitende, PINs, Rollen und Stammdaten bleiben geordnet und auffindbar.' },
              { title: 'Arbeitszeiten erfassen', description: 'Die Erfassung erfolgt per QR-Code und PIN – nachvollziehbar und ohne zusätzliche Geräte.' },
              { title: 'Zugänge für Verantwortliche', description: 'Filialleitungen erhalten passende Berechtigungen, um Daten zu prüfen und Teams zu organisieren.' },
              { title: 'Aktuelle Übersicht', description: 'Sehen Sie, wer eingestempelt ist und an welchen Standorten es Abweichungen gibt.' },
              { title: 'Daten exportieren', description: 'Exportieren Sie strukturierte Angaben für Abrechnung und interne Auswertungen.' },
              { title: 'Abwesenheiten verwalten', description: 'Urlaub, Krankheit und weitere Abwesenheiten lassen sich im System dokumentieren.' },
              { title: 'Zugriffsschutz', description: 'Rollen und Zugriffsrechte helfen, sensible Mitarbeiterinformationen zu schützen.' },
            ],
          },
          differentiators: {
            kicker: 'Warum ETT',
            title: 'Einfach genug für den Alltag, stark genug für Wachstum',
            items: [
              { title: 'Keine Hardware nötig', description: 'Keine Terminals, keine Installationskosten, keine Wartung. QR-Code und PIN reichen aus.' },
              { title: 'Für mehrere Filialen geeignet', description: 'ETT lässt sich für verschiedene Standorte, Teams und Abläufe nutzen.' },
              { title: 'Abweichungen im Blick', description: 'Unstimmigkeiten, Abwesenheiten und Mitarbeiterdaten werden an einer Stelle sichtbar.' },
              { title: 'Zentrale Plattform', description: 'Arbeitszeiterfassung, Personalverwaltung und Auswertungen sind in einem System gebündelt.' },
              { title: 'Für verschiedene Branchen', description: 'Unternehmen aus Handel, Gastronomie, Bau, Kioskbetrieb und Logistik können ETT nutzen.' },
            ],
          },
          hr: {
            kicker: 'Personalverwaltung',
            title: 'Mehr als Zeiterfassung: ein System für Ihr Team',
            subtitle: 'Verwalten Sie mehrere Standorte, Abwesenheiten und Monatsauswertungen zentral, statt zwischen verschiedenen Werkzeugen zu wechseln.',
            statement: 'Ersetzen Sie mehrere Tools durch ein System.',
            items: ['Urlaubsverwaltung', 'Krankmeldungen', 'Abwesenheiten', 'Monatsberichte', 'Mitarbeiterhistorie'],
          },
          pricing: {
            kicker: 'Preise',
            title: 'Klar kalkulierbar. Bereit für Wachstum.',
            subtitle: 'Starten Sie klein und skalieren Sie ETT, wenn Teams, Standorte und Anforderungen wachsen.',
            plans: [
              {
                name: 'Starter',
                price: '€28.99',
                description: 'Bestens für kleine Teams, die ohne Hardware professionell starten wollen.',
                badge: 'Für kleine Teams',
                features: ['Bis zu 25 Mitarbeitende', 'Grundfunktionen', 'Zeiterfassung per QR-Code und PIN', 'Grundlegende Auswertungen'],
                cta: 'Demo anfragen',
                featured: false,
              },
              {
                name: 'Business',
                price: '€59.99',
                description: 'Für wachsende Betriebe mit HR-Funktionen und mehreren Standorten.',
                badge: 'Beliebt',
                features: ['Bis zu 45 Mitarbeitende', 'Funktionen zur Personalverwaltung', 'Mehrere Filialen verwalten', 'Erweiterte Auswertungen'],
                cta: 'Jetzt starten',
                featured: true,
              },
              {
                name: 'Enterprise',
                price: 'Individuell',
                description: 'Für größere Organisationen mit individuellen Anforderungen und Priorität.',
                badge: 'Komplettsystem',
                features: ['Unbegrenzte Mitarbeitende', 'Unbegrenzte Standorte', 'Vollständiger Funktionsumfang', 'Priorisierte Unterstützung'],
                cta: 'Demo anfragen',
                featured: false,
              },
            ],
          },
          finalCta: {
            title: 'Möchten Sie die Arbeitszeiterfassung vereinfachen?',
            subtitle: 'Mit ETT erfassen und verwalten Sie Arbeitszeiten für Teams an mehreren Standorten zentral.',
          },
        },
        features: [
          'Arbeitszeiten digital erfassen',
          'Auswertungen und Berichte',
          'Rollen & Berechtigungen',
          'Datenexport und Anbindungen',
        ],
        featureGrid: [
          { title: 'Schnelle Erfassung', description: 'Arbeitszeiten in Sekunden erfassen – einfach und zuverlässig.' },
          { title: 'Übersichten und Berichte', description: 'Nachvollziehbare Auswertungen für Teams, Projekte und Zeiträume.' },
          { title: 'Rollen & Rechte', description: 'Zugriffskontrolle passend zu Ihrer Organisation.' },
          { title: 'Datenexport und Anbindungen', description: 'Datenexporte und Anschlussmöglichkeiten für bestehende Systeme.' },
          { title: 'Nachvollziehbare Erfassung', description: 'Strukturen für transparente Arbeitszeiten und Abläufe.' },
          { title: 'Skalierbar', description: 'Funktioniert vom kleinen Team bis zur wachsenden Organisation.' },
        ],
        longDescription: {
          summary: 'ETT bündelt Arbeitszeiterfassung und Personalverwaltung für Unternehmen mit mehreren Filialen. Mitarbeitende erfassen ihre Zeiten per QR-Code und PIN, ohne zusätzliche Geräte.',
          overview: [
            'ETT erfasst Arbeitszeiten digital und stellt die Daten für Auswertungen und Abrechnungen bereit.',
            'Die Bedienung ist auf eine einfache Erfassung, nachvollziehbare Zugriffsrechte und übersichtliche Berichte ausgelegt.',
          ],
          benefits: [
            'Mehr Transparenz über Zeiten und Projekte',
            'Weniger manueller Aufwand und Fehler',
            'Bessere Entscheidungsgrundlage durch Auswertungen',
            'Skalierbar für wachsende Teams',
          ],
          useCases: [
            'Agenturen & Dienstleister',
            'Projektteams',
            'Teams mit Schichtmodellen',
            'Reporting für Management',
          ],
          details: [
            'ETT ist so konzipiert, dass es mit Ihrer Organisation wächst – von einfachen Workflows bis zu erweiterten Rollen und Auswertungen.',
            'Eine übersichtliche Oberfläche hilft dabei, die Zeiterfassung in den Arbeitsalltag einzubinden.',
          ],
        },
      },
    },

    about: {
      title: 'Digitale Lösungen, die zu Ihrem Unternehmen passen',
      description:
        'InnoWare IT Services unterstützt Unternehmen bei Websites, individueller Software, IT-Support und digitalen Vorhaben. Wir klären gemeinsam den Bedarf und entwickeln passende Lösungen für konkrete Aufgaben im Arbeitsalltag.',
      imageAlt: 'Illustration einer Softwareplattform mit Dashboard, Code, Chatbot, mobiler App und Cloud, verbunden mit Technologien.',
      highlightTechnology: 'Technologie in der Illustration hervorheben',
      visualBadge: 'Beratung, Entwicklung & IT-Support',
      visualText: 'Wir besprechen Ihre Anforderungen und arbeiten mit Ihnen an einer passenden digitalen oder technischen Lösung.',
      strengths: [
        {
          title: 'Skalierbare Lösungen',
          description: 'Wir planen Lösungen passend zu Ihren heutigen Abläufen und berücksichtigen mögliche spätere Erweiterungen.',
        },
        {
          title: 'KI & Automatisierung',
          description: 'Wir prüfen, ob KI wiederkehrende Aufgaben unterstützen kann und ob der Einsatz zu Ihrem konkreten Bedarf passt.',
        },
        {
          title: 'Individuelle Entwicklung',
          description: 'Webanwendungen und Softwarelösungen planen wir anhand der Aufgaben, die sie für Ihr Unternehmen erfüllen sollen.',
        },
        {
          title: 'Zuverlässiger Support',
          description: 'Wir können Sie auch nach der Bereitstellung bei Fragen und den nächsten Entwicklungsschritten unterstützen.',
        },
      ],
      highlights: [
        'Innovation mit Substanz – von Strategie bis Umsetzung',
        'Premium-Qualität in Design, Code und Delivery',
        'Skalierbare Architekturen für nachhaltiges Wachstum',
      ],
    },

    contact: {
      title: 'Sprechen wir über Ihr Vorhaben',
      description: 'Teilen Sie uns kurz mit, wobei Sie Unterstützung suchen. Wir besprechen gemeinsam, was als Nächstes sinnvoll ist.',
      cta: 'Nachricht senden',
      whatsappCta: 'Auf WhatsApp chatten',
      info: {
        kicker: 'Direkter Kontakt',
        title: 'Was möchten Sie angehen?',
        description: 'Ob Website, Software, Automatisierung oder IT-Support: Beschreiben Sie Ihr Anliegen, damit wir es gemeinsam einordnen können.',
        email: 'E-Mail',
        phone: 'Telefon',
        whatsapp: 'WhatsApp',
        responseNote: 'Wir antworten in der Regel innerhalb von 24 Stunden.',
      },
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Ihr Name',
        emailLabel: 'E-Mail',
        emailPlaceholder: 'ihre.email@unternehmen.de',
        phoneLabel: 'Telefon (optional)',
        phonePlaceholder: '+49 ...',
        companyLabel: 'Unternehmen (optional)',
        companyPlaceholder: 'Ihr Unternehmen',
        sourceLabel: 'Wie haben Sie von uns erfahren?',
        sourcePlaceholder: 'Bitte auswählen',
        sourceOptions: { googleAd: 'Google-Anzeige', googleSearch: 'Google-Suche', recommendation: 'Empfehlung', socialMedia: 'Social Media', other: 'Sonstiges' },
        messageLabel: 'Nachricht',
        messagePlaceholder: 'Erzählen Sie uns kurz, wobei wir helfen können.',
        submit: 'Nachricht senden',
        sending: 'Wird gesendet...',
        success: 'Vielen Dank! Ihre Nachricht wurde gesendet. Wir melden uns zeitnah bei Ihnen.',
        error: 'Leider konnte die Nachricht nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.',
        errors: {
          name: 'Bitte geben Sie Ihren Namen ein.',
          email: 'Bitte geben Sie Ihre E-Mail-Adresse ein.',
          emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
          source: 'Bitte wählen Sie aus, wie Sie von uns erfahren haben.',
          message: 'Bitte schreiben Sie eine kurze Nachricht.',
        },
      },
    },

    impressum: {
      title: 'Impressum',
      company: 'InnoWare IT Services',
      owner: 'Inhaber: Najibullah Abassi',
      legalForm: 'Rechtsform: Einzelunternehmen',
      address: 'Brinkstraße 26, 58097 Hagen, Deutschland',
      labels: {
        email: 'E-Mail',
        phone: 'Telefon',
      },
      email: 'info@innoware-it.de',
      phone: CONTACT_PHONES,
      vat: 'Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE460991495',
      responsible:
        'Verantwortlich für den Inhalt gemäß § 55 Abs. 2 RStV: Najibullah Abassi, Brinkstraße 26, 58097 Hagen',
    },
    privacy: {
      title: 'Datenschutzerklärung',
      intro:
        'Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten personenbezogene Daten ausschließlich im Rahmen der gesetzlichen Datenschutzvorschriften (DSGVO, TMG).',
      hosting:
        'Diese Website wird über GitHub Pages (GitHub Inc., USA) gehostet. Beim Aufruf der Website werden durch den Hosting-Anbieter automatisch Informationen in sogenannten Server-Logfiles erhoben (z. B. IP-Adresse, Browsertyp, Betriebssystem, Zeitpunkt des Zugriffs).',
      data:
        'Diese Daten dienen ausschließlich der technischen Bereitstellung und Sicherheit der Website. Eine Zusammenführung dieser Daten mit anderen Datenquellen findet nicht statt.',
      tracking:
        'Diese Website verwendet keine Cookies, kein Tracking und keine Analyse-Tools, die personenbezogene Daten verarbeiten. Es werden ausschließlich SEO- und Performance-Analysen ohne Nutzertracking durchgeführt.',
      contact:
        'Bei Fragen zum Datenschutz können Sie sich jederzeit unter folgender E-Mail-Adresse an uns wenden:',
      email: 'info@innoware-it.de',
    },
footer: {
  rights: 'Alle Rechte vorbehalten',
  services: 'Leistungen',
  products: 'Produkte',
  contact: 'Kontakt',
  impressum: 'Impressum',
  privacy: 'Datenschutz',
},
  },

  en: {
    stage2: stage2.en,
    lettercraft: lettercraft.en,
    nav: {
      solutions: 'Services',
      technologies: 'Technologies',
      products: 'Products',
      about: 'About Us',
      careers: 'Careers',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchToEnglish: 'Switch to English',
      switchToGerman: 'Switch to German',
    },

    hero: {
      headline: 'Ongoing IT support and software development for businesses',
      subheadline: 'Software development, AI and IT services for businesses. Based in Hagen, we work remotely and on-site, across Europe and worldwide.',
      cta: 'Discuss a project',
      homeIntro: 'We look after your IT and build software, websites and AI solutions. Based in Hagen, we work remotely and on-site.',
      homeCta: 'Get in touch',
      supportCta: 'Explore IT support',
    },

    home: {
      company: 'Company',
      legal: 'Legal',
      location: 'Hagen, North Rhine-Westphalia',
      explore: 'Explore our services',
      introduction: 'Technology with your business in mind.',
      technologiesTitle: 'Frameworks & Technologies',
      technologiesIntro: 'We choose technologies to suit the needs of each project, rather than relying on a fixed toolkit.',
      categories: ['Frontend & Web', 'Mobile', 'Backend & APIs', 'Databases & Cloud', 'DevOps & Infrastructure', 'E-Commerce & Platforms'],
      roles: [
        ['Web applications', 'User interfaces', 'Interactive interfaces', 'Web interfaces', 'Type-safe development', 'Web application templates'],
        ['iOS applications', 'Android applications', 'Cross-platform apps', 'Hybrid apps'],
        ['Server-side applications', 'Web backends', 'PHP applications', 'Backend and automation', 'Flexible data APIs'],
        ['Relational database', 'Cloud services and data'],
        ['Containerization', 'Container orchestration'],
        ['Online stores', 'E-commerce platform', 'Video conferencing'],
      ],
    },

    careers: {
      title: 'Careers at InnoWare',
      intro: 'Thank you for your interest in InnoWare IT Services.',
      openings: 'Open positions',
      message: 'We currently have no open positions. Please check this page regularly.',
      contact: 'Send a general enquiry',
    },
    serviceArea: {
      title: 'Working together across borders',
      description: 'From our base in Hagen, we work with businesses online and on-site, across Europe and worldwide.',
    },
    map: {
      title: 'InnoWare IT Services on Google Maps',
      note: 'Loading the map retrieves content from Google.',
      load: 'Load map',
    },
    deliveryFlow: {
      title: 'From idea to launch',
      relatedService: 'Related service',
      technologies: 'Possible technologies, depending on the project',
      stages: [
        { title: 'Consultation', description: 'We talk through your goals, current situation and the tasks you need help with.' },
        { title: 'Concept', description: 'We develop a suitable concept and agree the scope and next steps with you.' },
        { title: 'Development', description: 'We carry out the agreed work and take your feedback into account.' },
        { title: 'Launch', description: 'We agree how to make the solution available and discuss the next steps together.' },
        { title: 'Support & improvement', description: 'If needed, we discuss support, maintenance and useful next steps.' },
      ],
    },
    seo: {
      defaultTitle: 'InnoWare IT Services | Web Development, IT Support & Software',
      defaultDescription:
        'Based in Hagen, InnoWare IT Services develops websites, custom software and AI solutions and provides IT services online and on-site.',
      defaultKeywords: ['InnoWare IT Services', 'web development', 'digital solutions', 'IT services', 'AI automation', 'software development'],
      primaryNavigation: 'Primary navigation',
      serviceTitleSuffix: 'InnoWare IT Services',
      productTitleSuffix: 'InnoWare Products',
      organization: {
        name: 'InnoWare IT Services',
        email: 'info@innoware-it.de',
        phone: CONTACT_PHONES,
        streetAddress: 'Brinkstraße 26',
        postalCode: '58097',
        addressLocality: 'Hagen',
        addressCountry: 'DE',
      },
      pages: {
        '/': {
          title: 'IT Support & Software Development in Hagen | InnoWare IT Services',
          description: 'Ongoing IT support, software development and AI solutions for businesses. InnoWare IT Services from Hagen: remote and on-site.',
          keywords: ['web development', 'IT support', 'online software', 'AI solutions', 'IT consulting'],
        },
        '/services': {
          title: 'IT Services | Software, IT Support, AI & Consulting',
          description: 'Explore five InnoWare services: online software, IT support and hardware, web development, AI solutions, and IT consulting.',
          keywords: ['IT services', 'software development', 'IT support', 'web development', 'AI solutions'],
        },
        '/products': {
          title: 'Digital Products | SaaS Tools by InnoWare',
          description: 'Explore InnoWare digital products: modern SaaS solutions, configurators, and tools for more productive business workflows.',
          keywords: ['SaaS products', 'digital products', 'product configurator', 'time tracking software'],
        },
        '/about': {
          title: 'About InnoWare IT Services | Software & IT Support',
          description: 'Learn about InnoWare IT Services and its work with software, IT support, and digital projects.',
          keywords: ['InnoWare', 'IT agency', 'digital product development', 'software agency'],
        },
        '/contact': {
          title: 'Contact for Software & IT | InnoWare in Hagen',
          description: 'Contact InnoWare in Hagen about software development, IT support, AI solutions and IT consulting online and on-site.',
          keywords: ['contact IT services', 'web development inquiry', 'software project', 'IT consulting contact'],
        },
        '/careers': {
          title: 'Careers at InnoWare IT Services in Hagen',
          description: 'Information about open positions and careers at InnoWare IT Services in Hagen, Germany.',
          keywords: ['InnoWare careers', 'jobs Hagen'],
        },
        '/impressum': {
          title: 'Legal Notice | InnoWare IT Services',
          description: 'Legal notice and provider information for InnoWare IT Services, owner Najibullah Abassi, Hagen.',
          keywords: ['InnoWare legal notice', 'provider information'],
        },
        '/datenschutz': {
          title: 'Privacy Policy | InnoWare IT Services',
          description: 'Privacy policy for InnoWare IT Services with information about hosting, contact, and personal data processing.',
          keywords: ['InnoWare privacy policy', 'data protection'],
        },
      },
    },

    services: {
      title: 'Our Services',
      subtitle: 'Practical IT and digital solutions for your day-to-day business.',
      viewDetails: 'Learn more',
      previewProblems: 'What we help solve',
      previewExamples: 'What we can provide',
      saas: {
        name: 'Custom Online Software',
        summary: 'Web-based software shaped around your processes and available online without a traditional desktop installation.',
        seoTitle: 'SaaS Development & Custom Online Software | InnoWare IT Services',
        seoDescription: 'InnoWare develops custom SaaS products and web-based software that businesses can use online and shape around their workflows.',
        seoKeywords: ['SaaS development', 'custom online software', 'web-based software', 'business software development'],
        hero: 'Custom online software for your business',
        description: 'We build web-based applications that people can access through a browser. Your staff or customers can use the software online without installing a traditional desktop program.',
        detail: {
          introTitle: 'Software built around the way you work',
          intro: 'We plan and build online software for specific business needs. This can include different user accounts, relevant features, and a foundation that can be extended when required.',
          problems: 'Manual work, disconnected tools, or off-the-shelf software that does not fit your workflows can waste time and make information harder to manage.',
          examples: 'Customer and booking portals, internal work tools, and online platforms with user accounts and optional subscriptions.',
        },
        features: [
          'User accounts and access levels',
          'Online access through a browser',
          'Features shaped around your workflows',
          'Optional subscriptions and payment models',
          'Connections to suitable existing systems',
          'Dashboards and reports',
        ],
        process: 'Our Development Process',
        processIntro:
          'We plan the application around your goals and build it in clear steps. The result is online software suited to your business and the tasks your users need to complete.',
        processSteps: [
          {
            title: 'Understand the need and users',
            description: 'We discuss who will use the software and which tasks it needs to support.',
          },
          {
            title: 'Plan features and access',
            description: 'We decide which areas and user accounts are needed and how people will access the application online.',
          },
          {
            title: 'Build in stages',
            description: 'We deliver the agreed features in manageable stages and include your feedback along the way.',
          },
          {
            title: 'Test and protect the application',
            description: 'We test the application on different devices, check access permissions, and handle data carefully.',
          },
          {
            title: 'Launch and improve',
            description: 'We make the software available online and discuss useful updates or new features.',
          },
        ],
      },
      webdev: {
        name: 'Websites & Custom Software',
        summary: 'Modern websites and tailored web applications for your customers and internal workflows.',
        seoTitle: 'Web Development & Custom Software from Hagen | InnoWare',
        seoDescription: 'Based in Hagen, InnoWare builds websites and custom applications for businesses, working online and on-site.',
        seoKeywords: ['business web development', 'custom software', 'web applications', 'website development'],
        hero: 'Websites and software built to fit',
        description: 'We create websites and web-based applications that explain information clearly and make specific tasks easier. The scope and features depend on your goals and the people who will use the solution.',
        detail: {
          introTitle: 'A clear online presence and useful digital tools',
          intro: 'From business websites to custom web applications, we plan and build digital solutions around your requirements.',
          problems: 'Outdated websites, awkward workflows, or missing digital tools can make everyday tasks unnecessarily difficult for customers and teams.',
          examples: 'Business websites, custom web applications, customer portals, and digital tools for recurring tasks.',
        },
        features: [
          'Business websites',
          'Web applications for specific tasks',
          'Customer and service portals',
          'Layouts for mobile devices',
          'Secure forms and user areas',
          'Ongoing updates and technical care',
        ],
        process: 'Our Development Process',
        processIntro:
          'We start by agreeing what the website or application needs to do. Then we plan, build, and review the solution with you.',
        processSteps: [
          {
            title: 'Requirements Clarity',
            description: 'We translate goals, workflows, and user needs into a clear product structure. The result is software that does real work, not just a polished interface.',
          },
          {
            title: 'Plan the structure and features',
            description: 'We plan the required pages, features, and connections to the tools you already use.',
          },
          {
            title: 'Build in stages',
            description: 'We develop the agreed features in stages and show you progress regularly.',
          },
          {
            title: 'Review usability and display',
            description: 'We check the application on computers and phones and improve clarity, ease of use, and loading speed.',
          },
          {
            title: 'Launch and maintain',
            description: 'We publish the website or application and discuss useful next updates.',
          },
        ],
      },
      ai: {
        name: 'AI Solutions & Chatbots',
        summary: 'AI can help answer common questions and support recurring tasks when used for the right purpose.',
        seoTitle: 'AI Solutions & Chatbot Development | InnoWare IT Services',
        seoDescription: 'InnoWare develops AI-powered chatbots and automations that can be connected to suitable business workflows.',
        seoKeywords: ['AI solutions for businesses', 'chatbot development', 'AI automation', 'business process automation'],
        hero: 'AI solutions and chatbots for business',
        description: 'We identify where artificial intelligence could be useful in your day-to-day work. Possible solutions include chatbots and support for recurring tasks.',
        detail: {
          introTitle: 'Support recurring work with a clear use case',
          intro: 'We develop AI-powered features and chatbots for a defined use case, then plan how they fit with your existing workflows.',
          problems: 'Frequently asked questions and repetitive manual steps take time away from other work.',
          examples: 'Chatbots for common questions, help finding information, and automation for clearly defined tasks.',
        },
        features: [
          'Chatbots for common questions',
          'AI-assisted information search',
          'Support for recurring tasks',
          'Automation for defined steps',
          'Connections to existing workflows',
          'Review and improvement of results',
        ],
        process: 'Our Development Process',
        processIntro:
          'We start with a specific task and check whether AI can genuinely help. Then we test a suitable solution and agree how it could fit into your work.',
        processSteps: [
          {
            title: 'Choose a task',
            description: 'We clarify which recurring task or common question needs support and what a useful result would look like.',
          },
          {
            title: 'Review available information',
            description: 'We check which information and software you already have and what the proposed solution would need.',
          },
          {
            title: 'Test an early version',
            description: 'We create a simple version of the chatbot or task flow so you can check whether it is useful.',
          },
          {
            title: 'Fit it into daily work',
            description: 'If the test is useful, we agree how the feature can connect with your existing software and routines.',
          },
          {
            title: 'Review and improve results',
            description: 'We review the results together and adjust responses or steps when needed.',
          },
        ],
      },
      consulting: {
        name: 'IT Consulting',
        summary: 'Clear guidance on IT, software, and practical next steps for your business.',
        seoTitle: 'IT Consulting for Businesses | InnoWare in Hagen',
        seoDescription: 'Based in Hagen, InnoWare advises businesses on IT strategy, software and digital workflows, online and on-site.',
        seoKeywords: ['IT consulting for businesses', 'IT strategy', 'digital transformation consulting', 'IT process improvement'],
        hero: 'IT consulting with a clear next step',
        description: 'We help you understand your current IT setup, compare options in plain language, and plan measures that support your goals.',
        detail: {
          introTitle: 'Make informed technology decisions',
          intro: 'Together, we review your goals, existing tools, and workflows, then identify concrete and understandable next steps.',
          problems: 'Unclear priorities, aging systems, and too many technical options can make decisions difficult and time-consuming.',
          examples: 'IT reviews, software and system selection advice, prioritizing digital projects, and guidance during implementation.',
        },
        features: [
          'Review of your current IT setup',
          'Planning practical next steps',
          'Advice on software selection',
          'Assessment of existing systems',
          'Guidance through change',
          'Simplifying digital workflows',
        ],
        process: 'Our Consulting Process',
        processIntro:
          'We review your current IT setup and goals. From there, we make clear recommendations and organize them by need and priority.',
        processSteps: [
          {
            title: 'Understand the current setup',
            description: 'We discuss your workflows, existing software, and the challenges you are dealing with.',
          },
          {
            title: 'Agree on next steps',
            description: 'We sort possible actions by benefit, effort, and urgency, then record the next steps.',
          },
          {
            title: 'Choose suitable solutions',
            description: 'We compare suitable software and systems and consider how well they match your requirements.',
          },
          {
            title: 'Support implementation',
            description: 'When needed, we help you put the agreed steps into practice in your day-to-day work.',
          },
          {
            title: 'Review the results together',
            description: 'We check what has improved and which further steps could be useful for your business.',
          },
        ],
      },
      infrastructure: {
        name: 'IT Support & Hardware',
        summary: 'Practical help with IT issues and guidance on choosing and setting up hardware.',
        seoTitle: 'Ongoing IT Support for Businesses in Hagen | InnoWare IT Services',
        seoDescription: 'Ongoing IT support, troubleshooting and hardware for businesses in and around Hagen: remote and on-site. Get in touch.',
        seoKeywords: ['business IT support', 'IT help', 'business hardware', 'IT setup', 'IT infrastructure'],
        hero: 'Ongoing IT support for businesses',
        description: "We look after your company's IT: from IT support and troubleshooting to hardware and advice. Remotely, and on-site when you need us.",
        careTitle: 'What IT care means with us',
        careText: 'We help with IT questions remotely and on-site, support you in choosing and setting up hardware, and provide IT advice.',
        serviceArea: 'Remotely for businesses anywhere, on-site in and around Hagen and, by arrangement, beyond.',
        inquiryCta: 'Get in touch',
        detail: {
          introTitle: 'Keep the technology your team relies on working',
          intro: 'We help set up workstations and IT systems to suit your business needs, and work with you to find the next step when an issue arises.',
          problems: 'IT issues interrupt work. Unsuitable or poorly configured equipment makes everyday tasks harder.',
          examples: 'Help with IT issues, hardware selection advice, workstation setup, and assistance with networks and backups.',
        },
        features: [
          'Support by arrangement',
          'Advice on hardware selection',
          'Workstation setup',
          'Network assistance',
          'Help with backups',
          'Care and review of your IT environment',
        ],
        process: 'Our Support Process',
        processIntro:
          'We review the devices and software your team uses and discuss where help is needed. Then we agree on suitable setup and support measures.',
        processSteps: [
          {
            title: 'Review your current IT',
            description: 'We look at your devices, network, and software, and discuss what support your team needs.',
          },
          {
            title: 'Agree on needs and approach',
            description: 'Together, we decide which devices need to be set up or replaced and what support is required.',
          },
          {
            title: 'Set up devices and access',
            description: 'We set up workstations and user access, taking privacy and data backups into account.',
          },
          {
            title: 'Help resolve IT issues',
            description: 'When an IT issue occurs, we help identify the cause and find a suitable way forward.',
          },
          {
            title: 'Review your IT regularly',
            description: 'For agreed support, we review the state of your IT and discuss any issues or improvements we identify.',
          },
        ],
      },
    },

    serviceDetail: {
      featuresTitle: 'How we can help',
      processPlaceholder: 'We shape the next steps around your requirements and project.',
    },

    products: {
      title: 'Our Products',
      featuresTitle: 'Features & Highlights',
      priceTitle: 'Price',
      pricePlaceholder: 'Price on request',
      badge: 'Premium SaaS Product',
      homepageBadge: 'Product',
      homepageCta: 'View Product',
      backToHome: 'Back to Home',

      cta: {
        liveDemo: 'Live Demo',
        viewPricing: 'View Pricing',
        contactUs: 'Contact Us',
      },

      video: {
        kicker: 'Product Video',
        title: 'A quick overview',
        subtitle: 'Placeholder for a future YouTube or Vimeo embed.',
        placeholderTitle: 'Video placeholder',
        placeholderHint: 'Embed a YouTube/Vimeo iframe here later.',
      },

      longDescription: {
        kicker: 'Details',
        title: 'More than just a tool',
        overviewTitle: 'Product overview',
        benefitsTitle: 'Benefits',
        useCasesTitle: 'Use cases',
        detailsTitle: 'Detailed explanation',
      },

      features: {
        kicker: 'Features',
        title: 'Everything you need',
        subtitle: 'A curated set of features designed to remove friction and drive results.',
      },

      pricing: {
        kicker: 'Pricing',
        title: 'Pricing that scales with you',
        subtitle: 'Choose the right plan — flexible, transparent, and scalable.',
        featuredBadge: 'Popular',
        plans: [
          {
            name: 'Starter',
            description: 'For small teams and early-stage needs.',
            price: '€—',
            billingNote: 'monthly · cancel anytime',
            features: ['Base setup', 'Email support', 'Standard features'],
            cta: 'Request a quote',
            featured: false,
          },
          {
            name: 'Business',
            description: 'For growing teams and higher demands.',
            price: '€—',
            billingNote: 'monthly · scalable',
            features: ['Everything in Starter', 'Priority support', 'Advanced features'],
            cta: 'Talk to sales',
            featured: true,
          },
          {
            name: 'Enterprise',
            description: 'For organizations with custom requirements.',
            price: 'On request',
            billingNote: 'custom proposal',
            features: ['SLA & customization', 'Security & compliance', 'Integrations'],
            cta: 'Contact enterprise',
            featured: false,
          },
        ],
      },

      liveDemo: {
        kicker: 'Live Demo',
        title: 'Try it now',
        subtitle: 'Launch a demo and experience the workflow in minutes.',
        cta: 'Try Live Demo',
      },

      contactCta: {
        title: 'Ready to get started?',
        subtitle: 'Tell us what you need — we’ll help you choose the right approach.',
        cta: 'Contact',
      },

      lettercraft3d: {
        name: 'LetterCraft 3D',
        tagline: 'Configure. Visualize. Order.',
        description: '3D illuminated letter configurator and online shop.',
        homepageHighlights: ['3D configurator', 'Shop flow', 'Real-time preview'],
        seoKeywords: ['3D product configurator', 'illuminated letter configurator', 'online shop', 'SaaS product', 'real-time preview'],
        features: [
          '3D product configurator',
          'Online shop & checkout flow',
          'Material and sizing options',
          'Real-time preview',
        ],
        featureGrid: [
          { title: 'Real-time configuration', description: 'See changes instantly in a smooth, intuitive preview.' },
          { title: 'Shop & checkout', description: 'Built-in ordering flow designed for conversion.' },
          { title: 'Options & variants', description: 'Flexible materials, sizing, and add-ons.' },
          { title: 'Clean workflow', description: 'From first idea to order in one clear path.' },
          { title: 'Scalable', description: 'Designed for many products, variants, and future expansion.' },
          { title: 'Premium UX', description: 'A high-end look and feel that builds trust.' },
        ],
        longDescription: {
          summary: 'LetterCraft 3D combines product configuration and e-commerce into a refined, modern experience.',
          overview: [
            'LetterCraft 3D is a 3D illuminated letter configurator that pairs elegant product visualization with a clear checkout flow.',
            'It’s built for a premium, conversion-oriented experience — from inspiration to purchase.',
          ],
          benefits: [
            'Faster quoting through a clear configuration flow',
            'Higher conversion with premium UX and trust signals',
            'Fewer back-and-forth questions thanks to clear variants',
            'Better data quality for production and fulfillment',
          ],
          useCases: [
            'Signage & illuminated advertising',
            'Indoor and outdoor branding',
            'Agencies with product catalogs',
            'B2B ordering with variants',
          ],
          details: [
            'The architecture is built to add new variants, materials, and add-ons without UI friction.',
            'The focus is clarity, performance, and a premium feel.',
          ],
        },
      },

      ett: {
        name: 'ETT – Employee Time Tracker',
        tagline: 'Workforce management for multiple locations.',
        description: 'All-in-one attendance, HR, and reporting system with no hardware, no app, and no installation costs.',
        homepageHighlights: ['QR + PIN', 'Multi-location', 'HR & reports'],
        seoKeywords: ['employee time tracking system', 'workforce management software', 'attendance tracking software', 'HR management system for businesses', 'time tracking for multiple locations'],
        landing: {
          cta: {
            requestDemo: 'Request Demo',
            contactUs: 'Contact Us',
            whatsapp: 'WhatsApp',
            getStarted: 'Get Started',
          },
          hero: {
            badge: 'All-in-One Workforce & HR Management System',
            title: 'Effortless Employee Time Tracking — No Hardware, No Hassle',
            subtitle: 'Track attendance across all your branches with a simple QR scan and PIN. Perfect for franchises, retail shops, and multi-location teams.',
            supporting: 'Save time, eliminate errors, and manage your workforce from one dashboard. Simple. Fast. Reliable.',
            dashboardLabel: 'Live Workforce Dashboard',
            dashboardTitle: 'All branches in one view',
            liveStatus: 'Live attendance & export ready',
            stats: [
              { value: '€0', label: 'Hardware cost' },
              { value: '15-200+', label: 'Employees scalable' },
              { value: 'QR + PIN', label: 'No app needed' },
              { value: 'Multi', label: 'Branch ready' },
            ],
          },
          howItWorks: {
            kicker: 'How it works',
            title: 'From branch to dashboard in seconds',
            subtitle: 'ETT is intentionally simple: no terminals, no mandatory app, no complex setup. Each branch gets its QR code and your team can start immediately.',
            steps: [
              { title: 'Print QR Code per Branch', description: 'Each location receives a unique QR code. Print it and place it where employees begin their shift.' },
              { title: 'Employee scans QR & enters PIN', description: 'Check-in works from an existing phone or tablet. No app download and no extra hardware required.' },
              { title: 'Clock In / Clock Out instantly', description: 'Work start and end times are captured immediately. Manual lists and avoidable errors disappear.' },
              { title: 'Managers monitor & export data', description: 'Managers review live attendance, absences, and reports from one dashboard and export data for payroll or HR.' },
            ],
          },
          audience: {
            kicker: 'Who it is for',
            title: 'Built for businesses with distributed teams and branches',
            subtitle: 'ETT is strongest when employees work across locations and you still need clear attendance data, HR workflows, and reporting.',
            statement: 'Ideal for companies managing 15 to 200+ employees across multiple branches.',
            items: [
              'Franchise owners',
              'Retail chains & supermarkets',
              'Construction companies',
              'Betting shops, kiosks & branch operations',
              'Restaurants & hospitality',
              'Logistics & field workforce',
            ],
          },
          features: {
            kicker: 'Features',
            title: 'Attendance, HR, and reporting in one system',
            subtitle: 'ETT brings time tracking and employee information together for businesses with teams across multiple locations.',
            items: [
              { title: 'Multi-Branch Management', description: 'Manage branches, teams, and locations centrally with a clean structure.' },
              { title: 'Employee Management', description: 'Keep employees, PINs, roles, and profile data organized and easy to find.' },
              { title: 'Smart Attendance Tracking', description: 'Capture attendance through QR and PIN: fast, traceable, and hardware-free.' },
              { title: 'Manager Controls', description: 'Give branch managers and supervisors the right permissions to review data and manage teams.' },
              { title: 'Live Dashboard', description: 'See who is clocked in, where exceptions happen, and which branches need attention.' },
              { title: 'Payroll Exports', description: 'Export structured data for payroll, reporting, and internal analysis.' },
              { title: 'HR Management', description: 'Handle leave, sick days, absences, and employee history directly in the system.' },
              { title: 'Security', description: 'Roles, access control, and traceable data structures protect sensitive workforce information.' },
            ],
          },
          differentiators: {
            kicker: 'Why ETT',
            title: 'Simple enough for daily work, strong enough for growth',
            items: [
              { title: 'No Hardware Needed', description: 'No terminals, no installation costs, no maintenance. A QR code and PIN are enough.' },
              { title: 'Built for Multi-Branch Growth', description: 'ETT scales with your locations, teams, and workflows from 15 to 200+ employees.' },
              { title: 'Smart Error & HR Handling', description: 'Exceptions, absences, and employee records become visible before they turn into operational noise.' },
              { title: 'All-in-One Workforce Platform', description: 'Attendance tracking software, HR management, and reporting come together in one platform.' },
              { title: 'Industry-Flexible', description: 'Retail, restaurants, construction, kiosks, logistics, and field teams can all work with the same simple flow.' },
            ],
          },
          hr: {
            kicker: 'HR & Workforce Management',
            title: 'More than time tracking: one system for your workforce',
            subtitle: 'ETT becomes the central HR layer for businesses that need to manage branches, absences, and monthly reports without switching between tools.',
            statement: 'Replace multiple tools with one system.',
            items: ['Leave management', 'Sick leave tracking', 'Absence tracking', 'Monthly reports', 'Employee history'],
          },
          pricing: {
            kicker: 'Pricing',
            title: 'Clear pricing. Ready to scale.',
            subtitle: 'Start small and expand ETT as teams, branches, and HR needs grow.',
            plans: [
              {
                name: 'Starter',
                price: '€28.99',
                description: 'Best for small teams that want professional attendance tracking without hardware.',
                badge: 'Best for small teams',
                features: ['Up to 25 employees', 'Core features', 'QR + PIN tracking', 'Basic reports'],
                cta: 'Request Demo',
                featured: false,
              },
              {
                name: 'Business',
                price: '€59.99',
                description: 'For growing businesses that need HR features and multi-branch control.',
                badge: 'Most popular',
                features: ['Up to 45 employees', 'HR features', 'Multi-branch', 'Advanced reports'],
                cta: 'Get Started',
                featured: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                description: 'For larger organizations with unlimited scale and priority support.',
                badge: 'Full system',
                features: ['Unlimited employees', 'Unlimited branches', 'Full system', 'Priority support'],
                cta: 'Request Demo',
                featured: false,
              },
            ],
          },
          finalCta: {
            title: 'Ready to simplify your workforce management?',
            subtitle: 'ETT is the simplest and smartest way to manage employees across multiple locations.',
          },
        },
        features: [
          'Digital time tracking',
          'Analytics & reporting',
          'Roles & permissions',
          'Exports and integrations',
        ],
        featureGrid: [
          { title: 'Fast tracking', description: 'Log work time in seconds — simple and reliable.' },
          { title: 'Dashboards & reports', description: 'Clear analytics for teams, projects, and time ranges.' },
          { title: 'Roles & access', description: 'Permissions that match how your organization works.' },
          { title: 'Exports & integrations', description: 'Export data and integrate with existing systems.' },
          { title: 'Compliance-ready', description: 'Structures designed for traceable time tracking processes.' },
          { title: 'Scalable', description: 'Works for small teams and grows with your organization.' },
        ],
        longDescription: {
          summary: 'ETT is an all-in-one workforce and HR management system for branch-based businesses, franchises, and multi-location teams, combining QR and PIN attendance tracking, HR features, and reporting with no hardware required.',
          overview: [
            'ETT enables digital time tracking and provides a reliable base for reports, analytics, and billing workflows.',
            'It’s built around ease of use, clear roles, and dependable reporting.',
          ],
          benefits: [
            'More transparency across time and projects',
            'Less manual work and fewer errors',
            'Better decisions with structured reporting',
            'Scales with growing teams',
          ],
          useCases: [
            'Agencies & service providers',
            'Project teams',
            'Shift-based teams',
            'Management reporting',
          ],
          details: [
            'ETT is designed to grow with your organization — from simple workflows to more advanced roles and analytics.',
            'With a clean structure and clear UI, time tracking becomes routine instead of friction.',
          ],
        },
      },
    },

    about: {
      title: 'Digital solutions that fit your business',
      description:
        'InnoWare IT Services helps businesses with websites, custom software, IT support, and digital projects. We clarify the need together and develop suitable solutions for practical tasks in your day-to-day work.',
      imageAlt: 'Illustration of a software platform with a dashboard, code, chatbot, mobile app and cloud, connected to technologies.',
      highlightTechnology: 'Highlight technology in the illustration',
      visualBadge: 'Consulting, development & IT support',
      visualText: 'We discuss your requirements and work with you on a suitable digital or technical solution.',
      strengths: [
        {
          title: 'Scalable Solutions',
          description: 'We plan solutions for your current workflows and consider how they may need to change later.',
        },
        {
          title: 'AI & Automation',
          description: 'We consider whether AI can support recurring tasks and whether it fits your specific needs.',
        },
        {
          title: 'Tailored Development',
          description: 'We plan web applications and software around the tasks they need to support in your business.',
        },
        {
          title: 'Reliable Support',
          description: 'We can continue to help after delivery with questions and the next stages of development.',
        },
      ],
      highlights: [
        'Meaningful innovation — from strategy to delivery',
        'Premium quality across design, code, and execution',
        'Scalable architectures for sustainable growth',
      ],
    },

    contact: {
      title: 'Tell us what you are working on',
      description: 'Briefly describe what you need help with. We can discuss the most useful next step together.',
      cta: 'Send Message',
      whatsappCta: 'Chat on WhatsApp',
      info: {
        kicker: 'Direct contact',
        title: 'What would you like to work on?',
        description: 'Whether it is a website, software, automation, or IT support, tell us what you need so we can understand the request.',
        email: 'Email',
        phone: 'Phone',
        whatsapp: 'WhatsApp',
        responseNote: 'We usually respond within 24 hours.',
      },
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@company.com',
        phoneLabel: 'Phone (optional)',
        phonePlaceholder: '+49 ...',
        companyLabel: 'Company (optional)',
        companyPlaceholder: 'Your company',
        sourceLabel: 'How did you find us?',
        sourcePlaceholder: 'Please select',
        sourceOptions: { googleAd: 'Google ad', googleSearch: 'Google search', recommendation: 'Recommendation', socialMedia: 'Social Media', other: 'Other' },
        messageLabel: 'Message',
        messagePlaceholder: 'Tell us briefly how we can help.',
        submit: 'Send Message',
        sending: 'Sending...',
        success: 'Thank you! Your message has been sent. We will get back to you shortly.',
        error: 'Sorry, your message could not be sent. Please try again or email us directly.',
        errors: {
          name: 'Please enter your name.',
          email: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          source: 'Please select how you found us.',
          message: 'Please write a short message.',
        },
      },
    },

    impressum: {
      title: 'Legal Notice',
      company: 'InnoWare IT Services',
      owner: 'Owner: Najibullah Abassi',
      legalForm: 'Legal form: Sole proprietorship',
      address: 'Brinkstraße 26, 58097 Hagen, Germany',
      labels: {
        email: 'Email',
        phone: 'Phone',
      },
      email: 'info@innoware-it.de',
      phone: CONTACT_PHONES,
      vat: 'VAT identification number (according to § 27a UStG): DE460991495',
      responsible:
        'Responsible for content in accordance with § 55(2) RStV: Najibullah Abassi, Brinkstraße 26, 58097 Hagen',
    },

    privacy: {
      title: 'Privacy Policy',
      intro:
        'Protecting your personal data is important to us. We process personal data only in accordance with applicable data protection laws (GDPR, TMG).',
      hosting:
        'This website is hosted on GitHub Pages (GitHub Inc., USA). When you access the site, the hosting provider automatically collects information in so-called server log files (e.g., IP address, browser type, operating system, and time of access).',
      data:
        'This data is used solely to operate and secure the website. It is not combined with other data sources.',
      tracking:
        'This website does not use cookies, tracking, or analytics tools that process personal data. We only use SEO and performance insights without user tracking.',
      contact:
        'If you have any questions about privacy, you can contact us at:',
      email: 'info@innoware-it.de',
    },

    footer: {
      rights: 'All rights reserved',
      services: 'Services',
      products: 'Products',
      contact: 'Contact',
      impressum: 'Legal Notice',
      privacy: 'Privacy Policy',
    },
  },
};
