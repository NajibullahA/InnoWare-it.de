export const stage2 = {
  de: {
    labels: {
      challenge: 'Die Herausforderung',
      deliverables: 'Was wir anbieten',
      benefits: 'Was das für Sie bedeutet',
      process: 'So kann die Zusammenarbeit aussehen',
      processIntro: 'Der konkrete Ablauf richtet sich nach Ihrem Vorhaben und wird gemeinsam vereinbart.',
      technologies: 'Passende Technologien',
      technologiesIntro: 'Die Auswahl richtet sich nach den Anforderungen des Projekts. Je nach Aufgabe können unter anderem diese Technologien infrage kommen:',
      allTechnologies: 'Alle Technologien ansehen',
      faq: 'Häufige Fragen',
      related: 'Das könnte Sie auch interessieren',
      service: 'Leistung ansehen',
      product: 'Produkt ansehen',
    },
    process: [
      { title: 'Bedarf besprechen', description: 'Wir sprechen über Ihre Ziele, die Ausgangslage und die Aufgaben, bei denen Sie Unterstützung benötigen.' },
      { title: 'Vorgehen planen', description: 'Wir entwickeln ein passendes Konzept und stimmen Umfang und nächste Schritte mit Ihnen ab.' },
      { title: 'Gemeinsam umsetzen', description: 'Wir setzen die vereinbarten Maßnahmen um und berücksichtigen Ihr Feedback.' },
      { title: 'Weiter begleiten', description: 'Bei Bedarf besprechen wir Unterstützung, Pflege und sinnvolle nächste Schritte.' },
    ],
    services: {
      saas: {
        benefits: [
          { title: 'Im Browser verfügbar', description: 'Nutzer können von geeigneten Geräten auf die Anwendung zugreifen.' },
          { title: 'Passend zu Ihren Abläufen', description: 'Funktionen und Zugänge orientieren sich an den Aufgaben Ihrer Nutzer.' },
          { title: 'Erweiterungen mitdenken', description: 'Weitere Funktionen können bei der Planung berücksichtigt werden.' },
        ],
        faq: [
          { question: 'Was ist der Unterschied zwischen SaaS und Online-Software?', answer: 'Online-Software wird über das Internet genutzt. SaaS bezeichnet ein Bereitstellungsmodell, bei dem eine Anwendung als Service angeboten wird, zum Beispiel mit einem Abonnement.' },
          { question: 'Kann die Anwendung unterschiedliche Nutzerrollen haben?', answer: 'Benutzerkonten und Zugriffsrechte können entsprechend den Anforderungen der Anwendung geplant werden.' },
          { question: 'Lässt sich bestehende Software anbinden?', answer: 'Eine Anbindung kann sinnvoll sein, wenn geeignete Schnittstellen vorhanden sind. Wir prüfen die Möglichkeiten anhand der beteiligten Systeme.' },
        ],
      },
      infrastructure: {
        benefits: [
          { title: 'Unterstützung nach Bedarf', description: 'Wir stimmen ab, bei welchen Fragen und Aufgaben Sie Hilfe benötigen.' },
          { title: 'Passende Arbeitsplätze', description: 'Geräte und Einrichtung werden an den Anforderungen Ihres Unternehmens ausgerichtet.' },
          { title: 'Klarer nächster Schritt', description: 'Bei IT-Problemen helfen wir, die Situation einzuordnen und Lösungen zu prüfen.' },
        ],
        faq: [
          { question: 'Bei welchen IT-Fragen können Sie unterstützen?', answer: 'Mögliche Themen sind Arbeitsplatzrechner, Netzwerke, Datensicherung und konkrete IT-Probleme. Den Umfang stimmen wir gemeinsam ab.' },
          { question: 'Beraten Sie auch bei der Auswahl von Hardware?', answer: 'Ja. Wir besprechen den Bedarf und helfen bei der Auswahl geeigneter Geräte und deren Einrichtung.' },
          { question: 'Ist laufende Betreuung möglich?', answer: 'Unterstützung und Betreuung können nach Bedarf vereinbart werden. Welche Leistungen sinnvoll sind, hängt von Ihrer IT-Umgebung ab.' },
        ],
      },
      webdev: {
        benefits: [
          { title: 'Für Ihre Zielgruppe gestaltet', description: 'Inhalte und Funktionen orientieren sich an den Menschen, die Ihre Lösung nutzen.' },
          { title: 'Auf verschiedenen Geräten nutzbar', description: 'Die Darstellung wird für passende Bildschirmgrößen geplant.' },
          { title: 'Individuelle Funktionen', description: 'Digitale Werkzeuge können konkrete Aufgaben und Abläufe unterstützen.' },
        ],
        faq: [
          { question: 'Entwickeln Sie sowohl Websites als auch Anwendungen?', answer: 'Ja. Das Spektrum reicht von Unternehmenswebsites bis zu individuellen Webanwendungen und Kundenportalen.' },
          { question: 'Wird die Website auch für Mobilgeräte gestaltet?', answer: 'Die Darstellung auf unterschiedlichen Geräten ist Teil der Planung und Prüfung einer Website oder Webanwendung.' },
          { question: 'Kann eine bestehende Anwendung weiterentwickelt werden?', answer: 'Das hängt von der bestehenden Lösung und Ihren Zielen ab. Wir prüfen zunächst die Ausgangslage und mögliche nächste Schritte.' },
        ],
      },
      ai: {
        benefits: [
          { title: 'Ein konkreter Anwendungsfall', description: 'Der Einsatz beginnt mit einer klar definierten Aufgabe statt mit Technik um ihrer selbst willen.' },
          { title: 'In Abläufe eingebunden', description: 'Wir betrachten, wie eine Funktion zu vorhandenen Werkzeugen und Prozessen passt.' },
          { title: 'Ergebnisse überprüfen', description: 'Antworten und Abläufe können gemeinsam geprüft und angepasst werden.' },
        ],
        faq: [
          { question: 'Für welche Aufgaben kann ein Chatbot eingesetzt werden?', answer: 'Ein möglicher Einsatz ist die Beantwortung häufig gestellter Fragen. Ob ein Chatbot sinnvoll ist, hängt von der Aufgabe und den verfügbaren Informationen ab.' },
          { question: 'Ist KI für jede Automatisierung notwendig?', answer: 'Nein. Zunächst sollte die Aufgabe geklärt werden; je nach Anforderung kann auch ein anderer technischer Ansatz besser passen.' },
          { question: 'Wie werden die Ergebnisse einer KI-Lösung geprüft?', answer: 'Wir stimmen geeignete Beispiele und Kriterien ab und überprüfen die Ergebnisse gemeinsam. Bei Bedarf werden Antworten oder Abläufe angepasst.' },
        ],
      },
      consulting: {
        benefits: [
          { title: 'Orientierung schaffen', description: 'Ziele, vorhandene Systeme und offene Fragen werden gemeinsam eingeordnet.' },
          { title: 'Optionen vergleichen', description: 'Technische Möglichkeiten lassen sich anhand Ihrer Anforderungen bewerten.' },
          { title: 'Prioritäten festlegen', description: 'Aus der Betrachtung können nachvollziehbare nächste Schritte entstehen.' },
        ],
        faq: [
          { question: 'Wann ist IT-Beratung sinnvoll?', answer: 'Zum Beispiel, wenn Sie Software auswählen, bestehende Abläufe überprüfen oder ein Digitalisierungsvorhaben planen möchten.' },
          { question: 'Muss bereits ein konkretes Projekt vorliegen?', answer: 'Nein. Ein erstes Gespräch kann auch dazu dienen, Ziele, Herausforderungen und mögliche nächste Schritte zu klären.' },
          { question: 'Unterstützen Sie auch bei der Umsetzung?', answer: 'Bei Bedarf können wir vereinbarte Maßnahmen begleiten. Umfang und Form der Unterstützung stimmen wir gemeinsam ab.' },
        ],
      },
    },
    about: {
      kicker: 'InnoWare IT Services · Hagen',
      title: 'Technologie für die Aufgaben Ihres Unternehmens.',
      approachTitle: 'Zusammenarbeit mit Blick auf das Ganze',
      approachIntro: 'Ein passendes Ergebnis beginnt mit einem Verständnis für Ihr Vorhaben. Die Zusammenarbeit wird auf Ihre Anforderungen abgestimmt.',
      approach: [
        { title: 'Zuhören und beraten', description: 'Wir besprechen Ihre Ziele und klären, welche Aufgaben eine Lösung erfüllen soll.' },
        { title: 'Technisch durchdacht umsetzen', description: 'Wir wählen Werkzeuge und Funktionen passend zum jeweiligen Bedarf.' },
        { title: 'Bei Bedarf weiter begleiten', description: 'Auch nach der Bereitstellung können wir bei Fragen und weiteren Schritten unterstützen.' },
      ],
      servicesTitle: 'Von der Beratung bis zur Umsetzung',
      productsTitle: 'Digitale Produkte',
      technologiesTitle: 'Technologien passend zum Projekt',
    },
    productSeo: {
      lettercraft3d: { title: 'LetterCraft 3D | Konfigurator für Leuchtbuchstaben', description: 'LetterCraft 3D: Online-Konfigurator für Leuchtbuchstaben mit Live-Vorschau, Preisberechnung und integriertem Checkout.' },
      ett: { title: 'ETT | Digitale Zeiterfassung für Unternehmen', description: 'ETT unterstützt Unternehmen bei digitaler Zeiterfassung und Personalverwaltung über mehrere Standorte hinweg.' },
    },
  },
  en: {
    labels: {
      challenge: 'The challenge',
      deliverables: 'What we offer',
      benefits: 'What this means for you',
      process: 'A practical way to work together',
      processIntro: 'The actual approach depends on your project and is agreed with you.',
      technologies: 'Relevant technologies',
      technologiesIntro: 'We select technologies to suit the project. Depending on the task, these may include:',
      allTechnologies: 'Explore all technologies',
      faq: 'Frequently asked questions',
      related: 'You may also be interested in',
      service: 'Explore service',
      product: 'Explore product',
    },
    process: [
      { title: 'Discuss your needs', description: 'We talk through your goals, current situation and the tasks you need help with.' },
      { title: 'Plan the approach', description: 'We develop a suitable concept and agree the scope and next steps with you.' },
      { title: 'Put the plan into action', description: 'We carry out the agreed work and take your feedback into account.' },
      { title: 'Continue the conversation', description: 'If needed, we discuss support, maintenance and useful next steps.' },
    ],
    services: {
      saas: {
        benefits: [
          { title: 'Available in a browser', description: 'Users can access the application from suitable devices.' },
          { title: 'Built around your workflows', description: 'Features and access reflect the tasks your users need to perform.' },
          { title: 'Room to evolve', description: 'Future features can be considered when planning the application.' },
        ],
        faq: [
          { question: 'What is the difference between SaaS and online software?', answer: 'Online software is accessed over the internet. SaaS is a delivery model in which an application is offered as a service, for example through a subscription.' },
          { question: 'Can the application have different user roles?', answer: 'User accounts and access permissions can be planned around the requirements of the application.' },
          { question: 'Can it connect to existing software?', answer: 'Integration may be possible when suitable interfaces are available. We assess the options for the systems involved.' },
        ],
      },
      infrastructure: {
        benefits: [
          { title: 'Support that fits', description: 'We agree where you need help and which tasks to address.' },
          { title: 'Workplaces suited to your needs', description: 'Devices and setup are selected around your business requirements.' },
          { title: 'A clear next step', description: 'When an IT issue arises, we help assess the situation and consider solutions.' },
        ],
        faq: [
          { question: 'What kinds of IT issues can you help with?', answer: 'Possible areas include workstations, networks, backups and specific IT problems. We agree the scope together.' },
          { question: 'Can you advise on hardware selection?', answer: 'Yes. We discuss your needs and help select and set up suitable devices.' },
          { question: 'Can ongoing support be arranged?', answer: 'Support can be agreed according to your needs. The appropriate scope depends on your IT environment.' },
        ],
      },
      webdev: {
        benefits: [
          { title: 'Designed for your audience', description: 'Content and features reflect the people who will use your solution.' },
          { title: 'Useful across devices', description: 'The interface is planned for appropriate screen sizes.' },
          { title: 'Features tailored to the task', description: 'Digital tools can support specific tasks and workflows.' },
        ],
        faq: [
          { question: 'Do you build both websites and applications?', answer: 'Yes. We work on projects ranging from business websites to custom web applications and customer portals.' },
          { question: 'Will the website work on mobile devices?', answer: 'Layouts for different devices are considered during the planning and review of a website or web application.' },
          { question: 'Can you improve an existing application?', answer: 'That depends on the existing solution and your goals. We first review the current situation and possible next steps.' },
        ],
      },
      ai: {
        benefits: [
          { title: 'A defined use case', description: 'The starting point is a clear task rather than technology for its own sake.' },
          { title: 'Connected to your work', description: 'We consider how a feature fits with existing tools and processes.' },
          { title: 'Results you can review', description: 'Responses and workflows can be reviewed and refined together.' },
        ],
        faq: [
          { question: 'What can a chatbot help with?', answer: 'One possible use is answering common questions. Whether a chatbot is suitable depends on the task and the information available.' },
          { question: 'Does every automation need AI?', answer: 'No. The task should be defined first; another technical approach may be more appropriate for the requirements.' },
          { question: 'How are AI results reviewed?', answer: 'We agree suitable examples and criteria, then review results together. Responses or workflows can be adjusted as needed.' },
        ],
      },
      consulting: {
        benefits: [
          { title: 'A clearer picture', description: 'Goals, existing systems and open questions are considered together.' },
          { title: 'Options in context', description: 'Technical choices can be assessed against your requirements.' },
          { title: 'Practical priorities', description: 'The review can lead to understandable next steps.' },
        ],
        faq: [
          { question: 'When is IT consulting useful?', answer: 'It can help when selecting software, reviewing existing workflows or planning a digital project.' },
          { question: 'Do I need a fully defined project first?', answer: 'No. An initial conversation can help clarify goals, challenges and possible next steps.' },
          { question: 'Can you help with implementation too?', answer: 'We can support agreed measures where needed. We decide the scope and form of support together.' },
        ],
      },
    },
    about: {
      kicker: 'InnoWare IT Services · Hagen',
      title: 'Technology for the work your business does.',
      approachTitle: 'A considered approach to working together',
      approachIntro: 'A useful solution starts with understanding your project. We shape our approach around your requirements.',
      approach: [
        { title: 'Listen and advise', description: 'We discuss your goals and clarify the tasks a solution needs to support.' },
        { title: 'Choose the right technical approach', description: 'We select tools and features to suit the requirements at hand.' },
        { title: 'Stay involved when needed', description: 'After delivery, we can continue to help with questions and next steps.' },
      ],
      servicesTitle: 'From advice to implementation',
      productsTitle: 'Digital products',
      technologiesTitle: 'Technologies chosen for the project',
    },
    productSeo: {
      lettercraft3d: { title: 'LetterCraft 3D | Illuminated Letter Configurator', description: 'LetterCraft 3D is an online configurator for illuminated letters with live previews, price calculation and integrated checkout.' },
      ett: { title: 'ETT | Digital Employee Time Tracking', description: 'ETT helps businesses manage digital time tracking and employee administration across multiple locations.' },
    },
  },
};
