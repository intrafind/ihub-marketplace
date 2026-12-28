/**
 * UI strings for the marketplace website. Wording follows the iHub admin
 * marketplace (shared/i18n in ihub-apps) so the site reads like the product.
 * Values may contain {placeholders}. Keys ending in "Html", and keys applied
 * through data-i18n-html, are trusted markup and are inserted as HTML.
 */
window.MARKETPLACE_I18N = {
  en: {
    'nav.skip': 'Skip to content',
    'nav.menu': 'Menu',
    'nav.main': 'Main navigation',
    'nav.browse': 'Browse',
    'nav.models': 'Open models',
    'nav.gettingStarted': 'Getting started',
    'nav.language': 'Switch to German',
    'nav.theme': 'Toggle dark mode',
    'brand.tagline': 'by IntraFind',

    'hero.eyebrow': 'Official iHub Marketplace',
    'hero.title': 'Ready-made AI content for iHub Apps',
    'hero.lead':
      'Browse the apps, model configurations, prompts, skills, workflows, and agents of the official IntraFind registry, then install them from your iHub admin panel with one click.',
    'hero.browse': 'Browse the catalog',
    'hero.start': 'Getting started',
    'hero.registryLabel': 'Registry URL',
    'hero.registryHint': 'Preconfigured in current iHub releases as “iHub Official Marketplace”.',
    'hero.registryHint.offline':
      'This copy of the marketplace runs inside your network. Add this URL as a registry in your iHub.',

    'common.copy': 'Copy',
    'common.copied': 'Copied',
    'common.copyFailed': 'Copy failed',
    'common.loading': 'Loading…',
    'common.close': 'Close',
    'common.cancel': 'Cancel',
    'common.save': 'Save',

    'browse.title': 'Marketplace',
    'browse.subtitle': 'Discover content you can install into iHub',
    'browse.typeFilter': 'Filter by type',
    'browse.search': 'Search items...',
    'browse.category': 'Category',
    'browse.allCategories': 'All Categories',
    'browse.sort': 'Sort',
    'browse.sortDefault': 'Catalog order',
    'browse.sortName': 'Name (A–Z)',
    'browse.noResults': 'No items found. Try adjusting your filters.',
    'browse.loadError': 'The catalog could not be loaded. Please try again later.',
    'browse.pagination': 'Pagination',
    'browse.prev': 'Previous page',
    'browse.next': 'Next page',
    'browse.count': 'Showing {from}–{to} of {total} items',
    'browse.countOne': 'Showing 1 item',

    'types.all': 'All',
    'types.app': 'App',
    'types.apps': 'Apps',
    'types.model': 'Model',
    'types.models': 'Models',
    'types.prompt': 'Prompt',
    'types.prompts': 'Prompts',
    'types.skill': 'Skill',
    'types.skills': 'Skills',
    'types.workflow': 'Workflow',
    'types.workflows': 'Workflows',
    'types.agent': 'Agent',
    'types.agents': 'Agents',
    'types.integration': 'Integration',
    'types.integrations': 'Integrations',

    'categories.analysis': 'Analysis',
    'categories.business': 'Business',
    'categories.coding': 'Coding',
    'categories.communication': 'Communication',
    'categories.compliance': 'Compliance',
    'categories.creative': 'Creative',
    'categories.finance': 'Finance',
    'categories.hr': 'HR',
    'categories.intrafind': 'IntraFind',
    'categories.leadership': 'Leadership',
    'categories.legal': 'Legal',
    'categories.marketing': 'Marketing',
    'categories.operations': 'Operations',
    'categories.product': 'Product',
    'categories.productivity': 'Productivity',
    'categories.sales': 'Sales',
    'categories.security': 'Security',
    'categories.support': 'Support',
    'categories.utility': 'Utility',
    'categories.writing': 'Writing',

    'card.details': 'Details',
    'card.by': 'by {author}',

    'ihub.connect': 'Connect your iHub',
    'ihub.connected': 'iHub: {host}',
    'ihub.title': 'Connect your iHub',
    'ihub.text':
      'Enter the address of your iHub instance. Items then get an “Open in iHub” button that takes you straight to the item in Admin → Marketplace. The address is stored only in this browser.',
    'ihub.label': 'iHub URL',
    'ihub.invalid': 'Enter a full URL starting with http:// or https://',
    'ihub.clear': 'Disconnect',
    'ihub.open': 'Open in iHub',
    'ihub.saved': 'Connected to {host}',
    'ihub.removed': 'iHub disconnected',

    'detail.overview': 'Overview',
    'detail.content': 'Content',
    'detail.description': 'Description',
    'detail.tags': 'Tags',
    'detail.details': 'Details',
    'detail.id': 'ID',
    'detail.type': 'Type',
    'detail.category': 'Category',
    'detail.version': 'Version',
    'detail.author': 'Author',
    'detail.license': 'License',
    'detail.source': 'Source',
    'detail.registry': 'Registry',
    'detail.github': 'View on GitHub',
    'detail.download': 'Download',
    'detail.copyLink': 'Copy link',
    'detail.linkCopied': 'Link copied',
    'detail.howToInstall': 'How to install',
    'detail.installStepsHtml':
      'In iHub, open <strong>Admin → Marketplace</strong>, search for <strong>{name}</strong>, and click <strong>Install</strong>.',
    'detail.modelNote':
      'Model configurations contain no API keys. Add the key for the provider in iHub after installing.',
    'detail.noPreview': 'No content preview available.',
    'detail.previewError': 'The content could not be loaded.',

    'start.title': 'Getting started',
    'start.subtitle': 'From zero to your first installed app in three steps.',
    'start.step1.title': 'Run iHub Apps',
    'start.step1.text':
      'Install iHub with the one-line installer, run the Docker image, or download a standalone binary. iHub configures itself on first start.',
    'start.step1.text.offline':
      'Run iHub Apps in your network. This copy of the marketplace is all it needs: nothing is fetched from the internet.',
    'start.step1.guide': 'Getting started guide',
    'start.step1.install': 'Installation options',
    'start.step1.releases': 'Releases',
    'start.step2.title': 'Open the marketplace',
    'start.step2.text':
      'Open iHub (<strong>http://localhost:3001</strong> for the binary, <strong>http://localhost:3000</strong> for Docker) and sign in as an administrator. The marketplace is on by default: open <strong>Admin → Marketplace</strong>, or install integrations from <strong>Admin → Integrations → Catalog</strong>. The <em>iHub Official Marketplace</em> registry is already configured.',
    'start.step2.hint':
      'Registry missing on an older install? Choose <strong>Manage Registries → Add Registry</strong> and paste the registry URL above.',
    'start.step2.text.offline':
      'Sign in to iHub as an administrator and open <strong>Admin → Marketplace → Manage Registries</strong>. Choose <strong>Add Registry</strong>, paste the registry URL above and use <strong>Test Connection</strong>, then <strong>Save</strong>.',
    'start.step2.hint.offline':
      'Switch off the preconfigured <em>iHub Official Marketplace</em> registry: it needs internet access.',
    'start.step3.title': 'Install content',
    'start.step3.text':
      'Pick an item and click Install. Apps, prompts, skills, and workflows are ready right away; models need an API key for their provider, set in Admin → Providers or as an environment variable.',
    'start.step3.hint':
      'Tip: connect your iHub on this page and every item gets a button that opens it in your iHub admin panel.',

    'contribute.title': 'Share your own content',
    'contribute.text':
      'Built an app or a skill your team loves? Add it to the catalog with a pull request.',
    'contribute.cta': 'Contribute on GitHub',

    'footer.license': 'BSD 3-Clause License with Mandatory Attribution',
    'footer.navigation': 'Footer navigation'
  },

  de: {
    'nav.skip': 'Zum Inhalt springen',
    'nav.menu': 'Menü',
    'nav.main': 'Hauptnavigation',
    'nav.browse': 'Durchsuchen',
    'nav.models': 'Offene Modelle',
    'nav.gettingStarted': 'Erste Schritte',
    'nav.language': 'Auf Englisch umschalten',
    'nav.theme': 'Dunkelmodus umschalten',
    'brand.tagline': 'von IntraFind',

    'hero.eyebrow': 'Offizieller iHub-Marktplatz',
    'hero.title': 'Fertige KI-Inhalte für iHub Apps',
    'hero.lead':
      'Entdecken Sie Apps, Modellkonfigurationen, Prompts, Skills, Workflows und Agenten aus der offiziellen IntraFind-Registry und installieren Sie sie mit einem Klick in Ihrer iHub-Administration.',
    'hero.browse': 'Katalog durchsuchen',
    'hero.start': 'Erste Schritte',
    'hero.registryLabel': 'Registry-URL',
    'hero.registryHint':
      'In aktuellen iHub-Versionen als „iHub Official Marketplace“ vorkonfiguriert.',
    'hero.registryHint.offline':
      'Diese Kopie des Marktplatzes läuft in Ihrem Netzwerk. Tragen Sie diese URL in Ihrem iHub als Registry ein.',

    'common.copy': 'Kopieren',
    'common.copied': 'Kopiert',
    'common.copyFailed': 'Kopieren fehlgeschlagen',
    'common.loading': 'Wird geladen…',
    'common.close': 'Schließen',
    'common.cancel': 'Abbrechen',
    'common.save': 'Speichern',

    'browse.title': 'Marktplatz',
    'browse.subtitle': 'Inhalte entdecken, die Sie in iHub installieren können',
    'browse.typeFilter': 'Nach Typ filtern',
    'browse.search': 'Elemente suchen...',
    'browse.category': 'Kategorie',
    'browse.allCategories': 'Alle Kategorien',
    'browse.sort': 'Sortierung',
    'browse.sortDefault': 'Katalogreihenfolge',
    'browse.sortName': 'Name (A–Z)',
    'browse.noResults': 'Keine Elemente gefunden. Passen Sie Ihre Filter an.',
    'browse.loadError':
      'Der Katalog konnte nicht geladen werden. Bitte versuchen Sie es später erneut.',
    'browse.pagination': 'Seitennavigation',
    'browse.prev': 'Vorherige Seite',
    'browse.next': 'Nächste Seite',
    'browse.count': '{from}–{to} von {total} Elementen',
    'browse.countOne': '1 Element',

    'types.all': 'Alle',
    'types.app': 'App',
    'types.apps': 'Apps',
    'types.model': 'Modell',
    'types.models': 'Modelle',
    'types.prompt': 'Prompt',
    'types.prompts': 'Prompts',
    'types.skill': 'Skill',
    'types.skills': 'Skills',
    'types.workflow': 'Workflow',
    'types.workflows': 'Workflows',
    'types.agent': 'Agent',
    'types.agents': 'Agenten',
    'types.integration': 'Integration',
    'types.integrations': 'Integrationen',

    'categories.analysis': 'Analyse',
    'categories.business': 'Business',
    'categories.coding': 'Programmierung',
    'categories.communication': 'Kommunikation',
    'categories.compliance': 'Compliance',
    'categories.creative': 'Kreativ',
    'categories.finance': 'Finanzen',
    'categories.hr': 'Personal',
    'categories.intrafind': 'IntraFind',
    'categories.leadership': 'Führung',
    'categories.legal': 'Recht',
    'categories.marketing': 'Marketing',
    'categories.operations': 'Betrieb',
    'categories.product': 'Produkt',
    'categories.productivity': 'Produktivität',
    'categories.sales': 'Vertrieb',
    'categories.security': 'Sicherheit',
    'categories.support': 'Support',
    'categories.utility': 'Werkzeuge',
    'categories.writing': 'Schreiben',

    'card.details': 'Details',
    'card.by': 'von {author}',

    'ihub.connect': 'Ihr iHub verbinden',
    'ihub.connected': 'iHub: {host}',
    'ihub.title': 'Ihr iHub verbinden',
    'ihub.text':
      'Geben Sie die Adresse Ihrer iHub-Instanz ein. Elemente erhalten dann eine Schaltfläche „In iHub öffnen“, die direkt zum Element unter Admin → Marktplatz führt. Die Adresse wird nur in diesem Browser gespeichert.',
    'ihub.label': 'iHub-URL',
    'ihub.invalid': 'Geben Sie eine vollständige URL mit http:// oder https:// ein',
    'ihub.clear': 'Trennen',
    'ihub.open': 'In iHub öffnen',
    'ihub.saved': 'Mit {host} verbunden',
    'ihub.removed': 'iHub getrennt',

    'detail.overview': 'Übersicht',
    'detail.content': 'Inhalt',
    'detail.description': 'Beschreibung',
    'detail.tags': 'Tags',
    'detail.details': 'Details',
    'detail.id': 'ID',
    'detail.type': 'Typ',
    'detail.category': 'Kategorie',
    'detail.version': 'Version',
    'detail.author': 'Autor',
    'detail.license': 'Lizenz',
    'detail.source': 'Quelle',
    'detail.registry': 'Registry',
    'detail.github': 'Auf GitHub ansehen',
    'detail.download': 'Herunterladen',
    'detail.copyLink': 'Link kopieren',
    'detail.linkCopied': 'Link kopiert',
    'detail.howToInstall': 'Installation',
    'detail.installStepsHtml':
      'Öffnen Sie in iHub <strong>Admin → Marktplatz</strong>, suchen Sie nach <strong>{name}</strong> und klicken Sie auf <strong>Installieren</strong>.',
    'detail.modelNote':
      'Modellkonfigurationen enthalten keine API-Schlüssel. Hinterlegen Sie nach der Installation den Schlüssel des Anbieters in iHub.',
    'detail.noPreview': 'Keine Inhaltsvorschau verfügbar.',
    'detail.previewError': 'Der Inhalt konnte nicht geladen werden.',

    'start.title': 'Erste Schritte',
    'start.subtitle': 'In drei Schritten zur ersten installierten App.',
    'start.step1.title': 'iHub Apps starten',
    'start.step1.text':
      'Installieren Sie iHub mit dem Einzeiler-Installer, starten Sie das Docker-Image oder laden Sie ein eigenständiges Binary herunter. iHub richtet sich beim ersten Start selbst ein.',
    'start.step1.text.offline':
      'Betreiben Sie iHub Apps in Ihrem Netzwerk. Diese Kopie des Marktplatzes genügt: Es wird nichts aus dem Internet geladen.',
    'start.step1.guide': 'Leitfaden „Erste Schritte“',
    'start.step1.install': 'Installationsoptionen',
    'start.step1.releases': 'Releases',
    'start.step2.title': 'Marktplatz öffnen',
    'start.step2.text':
      'Öffnen Sie iHub (<strong>http://localhost:3001</strong> beim Binary, <strong>http://localhost:3000</strong> bei Docker) und melden Sie sich als Administrator an. Der Marktplatz ist standardmäßig eingeschaltet: Öffnen Sie <strong>Admin → Marktplatz</strong> oder installieren Sie Integrationen unter <strong>Admin → Integrationen → Katalog</strong>. Die Registry <em>iHub Official Marketplace</em> ist bereits eingerichtet.',
    'start.step2.hint':
      'Fehlt die Registry in einer älteren Installation? Wählen Sie <strong>Registries verwalten → Registry hinzufügen</strong> und fügen Sie die Registry-URL von oben ein.',
    'start.step2.text.offline':
      'Melden Sie sich als Administrator in iHub an und öffnen Sie <strong>Admin → Marktplatz → Registries verwalten</strong>. Wählen Sie <strong>Registry hinzufügen</strong>, fügen Sie die Registry-URL von oben ein, prüfen Sie sie mit <strong>Verbindung testen</strong> und speichern Sie.',
    'start.step2.hint.offline':
      'Schalten Sie die vorkonfigurierte Registry <em>iHub Official Marketplace</em> aus: Sie benötigt Internetzugang.',
    'start.step3.title': 'Inhalte installieren',
    'start.step3.text':
      'Wählen Sie ein Element und klicken Sie auf Installieren. Apps, Prompts, Skills und Workflows sind sofort einsatzbereit; Modelle benötigen einen API-Schlüssel des Anbieters, den Sie unter Admin → Providers oder als Umgebungsvariable hinterlegen.',
    'start.step3.hint':
      'Tipp: Verbinden Sie Ihr iHub auf dieser Seite, dann erhält jedes Element eine Schaltfläche, die es direkt in Ihrer iHub-Administration öffnet.',

    'contribute.title': 'Eigene Inhalte teilen',
    'contribute.text':
      'Sie haben eine App oder einen Skill gebaut, den Ihr Team liebt? Nehmen Sie ihn per Pull Request in den Katalog auf.',
    'contribute.cta': 'Auf GitHub beitragen',

    'footer.license': 'BSD-3-Clause-Lizenz mit verpflichtender Namensnennung',
    'footer.navigation': 'Fußzeilennavigation'
  }
};
