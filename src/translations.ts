import { ProductCategory } from './CartContext';

export type Language = 'nl' | 'en' | 'fr' | 'ar' | 'tzm';

export interface ProductTranslation {
  id: string;
  category: ProductCategory;
  categoryLabel: string;
  name: string;
  unit: string;
  desc: string;
  price: number;
  note?: string;
}

export interface Translation {
  brand: {
    name: string;
    domain: string;
    phoneDisplay: string;
    whatsappNumber: string;
    tagline: string;
    origin: string;
  };
  nav: {
    home: string;
    about: string;
    menu: string;
    location: string;
    cart: string;
  };
  hero: {
    kicker: string;
    title: string;
    tagline: string;
    subtitle: string;
    menuBtn: string;
    whatsappBtn: string;
    highlights: {
      value: string;
      label: string;
    }[];
  };
  about: {
    kicker: string;
    title: string;
    content: string;
    secondaryContent: string;
    pillars: {
      title: string;
      desc: string;
    }[];
    harvestTitle: string;
    harvestDesc: string;
  };
  menu: {
    kicker: string;
    title: string;
    subtitle: string;
    allTab: string;
    categories: {
      'olive-oil': string;
      olives: string;
      almonds: string;
      amlou: string;
    };
    currency: string;
    addToCart: string;
    addedFeedback: string;
    quickWhatsApp: string;
    limitedNotice: string;
    items: ProductTranslation[];
  };
  cart: {
    title: string;
    empty: string;
    emptySub: string;
    total: string;
    checkoutBtn: string;
    pickupNotice: string;
    clearCart: string;
    itemLabel: string;
    itemsLabel: string;
    viewCart: string;
    fulfillmentLabel: string;
    deliveryOption: string;
    pickupOption: string;
    addressLabel: string;
    addressPlaceholder: string;
    nameLabel: string;
    customerNamePlaceholder: string;
    phoneLabel: string;
    customerPhonePlaceholder: string;
    noteLabel: string;
    customerNotePlaceholder: string;
    paymentLabel: string;
    paymentBunqTitle: string;
    paymentBunqDesc: string;
    paymentCashTitle: string;
    paymentCashDesc: string;
    errorNameRequired: string;
    errorAddressRequired: string;
    confirmOnlineTitle: string;
    confirmCashTitle: string;
    confirmOnlineSub: string;
    confirmCashSub: string;
    checkoutBtnBunq: string;
    checkoutBtnCash: string;
    awaitingPaymentTitle: string;
    awaitingPaymentSub: string;
    confirmPaidBtn: string;
    reopenPayLinkBtn: string;
    paidAndOrderedTitle: string;
    paidAndOrderedSub: string;
    orderIdLabel: string;
    openWhatsAppAgainBtn: string;
    sendWhatsAppBtn: string;
    editOrderBtn: string;
    newOrderBtn: string;
    whatsappHint: string;
  };
  location: {
    kicker: string;
    title: string;
    desc: string;
    regionTitle: string;
    regionDesc: string;
    scanTitle: string;
    scanSub: string;
    scanBtn: string;
    openMaps: string;
    coords: string;
    limitedBanner: string;
  };
  footer: {
    harvestLabel: string;
    harvestText: string;
    contactLabel: string;
    contactText: string;
    guaranteeLabel: string;
    guaranteeText: string;
    copyright: string;
  };
}

const SHARED_BRAND = {
  name: 'WEWWES Olive Oil',
  domain: 'wewwesoil.com',
  phoneDisplay: '06 18 87 55 58',
  whatsappNumber: '31618875558',
};

export const translations: Record<Language, Translation> = {
  nl: {
    brand: {
      ...SHARED_BRAND,
      tagline: '100% Biologisch · Koud Geperst · Regio Agourai / Meknes',
      origin: 'Agourai Gebergte · Meknes, Marokko',
    },
    nav: {
      home: 'Home',
      about: 'Ons Verhaal',
      menu: 'Assortiment',
      location: 'Herkomst & Bestellen',
      cart: 'Winkelwagen',
    },
    hero: {
      kicker: 'Agourai, regio Meknes · Beperkte oogst (OP = OP)',
      title: 'Puur uit de bergen van Agourai.',
      tagline: 'WEWWES Extra Vierge Olijfolie & Ambachtelijke Streekproducten',
      subtitle:
        'Rechtstreeks van kleinschalige olijfgaarden in het berggebied van Agourai bij Meknes. Koud geperst, ongefilterd waar mogelijk, en met zorg verpakt zonder tussenpersonen.',
      menuBtn: 'Bekijk assortiment',
      whatsappBtn: 'Bestel via WhatsApp',
      highlights: [
        { value: '100%', label: 'Biologisch geteeld' },
        { value: 'Koud', label: 'Eerste persing' },
        { value: 'Agourai', label: 'Meknes gebergte' },
        { value: 'OP = OP', label: 'Beperkte voorraad' },
      ],
    },
    about: {
      kicker: 'Direct uit de natuur',
      title: 'Van de zonovergoten hellingen van Agourai naar jouw tafel.',
      content:
        'In de heuvels rond Agourai (regio Meknes) groeien eeuwenoude olijfbomen in mineraalrijke berggrond. De vruchten worden met de hand geoogst en direct koud geperst om de rijke smaak, diepgroene kleur en natuurlijke antioxidanten te behouden.',
      secondaryContent:
        'Naast onze extra vierge olijfolie selecteren wij ieder seizoen een kleine oplage bergolijven, knapperig geroosterde amandelen en vers gemalen traditionele Amlou. Omdat wij uitsluitend met één oogst per jaar werken, geldt: beperkte voorraad, OP = OP.',
      pillars: [
        {
          title: '100% Biologisch',
          desc: 'Geteeld zonder kunstmest of chemische bestrijdingsmiddelen in de schone berglucht van Agourai.',
        },
        {
          title: 'Koud Geperst',
          desc: 'Mechanische eerste persing op lage temperatuur voor een zachte, peperige en fruitige afdronk.',
        },
        {
          title: 'Kleine Oplage',
          desc: 'Iedere fles, pot en blik komt uit de huidige seizoensoogst. Op is echt op.',
        },
        {
          title: 'Persoonlijk Contact',
          desc: 'Eenvoudig en direct bestellen via WhatsApp op 06 18 87 55 58 zonder omwegen.',
        },
      ],
      harvestTitle: 'Huidige seizoensoogst beschikbaar',
      harvestDesc:
        'Bestel jouw literflessen, 5-liter voordeelblikken, bergolijven, amandelen en traditionele Amlou zolang de voorraad strekt.',
    },
    menu: {
      kicker: 'Seizoenscollectie · wewwesoil.com',
      title: 'Ons Assortiment',
      subtitle: 'Prijzen in euro (€). Voeg producten toe aan je winkelwagen en rond je bestelling direct af via WhatsApp.',
      allTab: 'Alles',
      categories: {
        'olive-oil': 'Olijfolie',
        olives: 'Olijven',
        almonds: 'Amandelen',
        amlou: 'Amlou',
      },
      currency: '€',
      addToCart: 'In winkelwagen',
      addedFeedback: 'Toegevoegd',
      quickWhatsApp: 'Direct via WhatsApp',
      limitedNotice: 'Beperkte voorraad · OP = OP',
      items: [
        {
          id: 'olive-oil-1l',
          category: 'olive-oil',
          categoryLabel: 'Olijfolie',
          name: 'WEWWES Extra Vierge Olijfolie',
          unit: '1 Liter',
          desc: '100% biologisch, koud geperst, regio Meknes / Agourai.',
          price: 9.0,
          note: 'Eerste persing',
        },
        {
          id: 'olive-oil-5l',
          category: 'olive-oil',
          categoryLabel: 'Olijfolie',
          name: 'WEWWES Extra Vierge Olijfolie',
          unit: '5 Liter',
          desc: 'Voordeelverpakking, koud geperst, beperkte voorraad.',
          price: 42.5,
          note: 'Beperkte voorraad',
        },
        {
          id: 'olives-green-500g',
          category: 'olives',
          categoryLabel: 'Olijven',
          name: 'Groene Bergolijven',
          unit: '500 g',
          desc: 'Natuurlijk gerijpt, volle smaak.',
          price: 5.5,
        },
        {
          id: 'olives-mix-500g',
          category: 'olives',
          categoryLabel: 'Olijven',
          name: 'Zwarte & Groene Olijvenmix',
          unit: '500 g',
          desc: 'Ambachtelijk bereid met kruiden.',
          price: 6.0,
        },
        {
          id: 'almonds-natural-500g',
          category: 'almonds',
          categoryLabel: 'Amandelen',
          name: 'Geroosterde Amandelen Naturel',
          unit: '500 g',
          desc: 'Knapperig geroosterd, puur.',
          price: 8.5,
        },
        {
          id: 'almonds-salted-500g',
          category: 'almonds',
          categoryLabel: 'Amandelen',
          name: 'Geroosterde Amandelen Licht Gezouten',
          unit: '500 g',
          desc: 'Volle smaak voor bij de borrel of thee.',
          price: 8.95,
        },
        {
          id: 'amlou-250g',
          category: 'amlou',
          categoryLabel: 'Amlou',
          name: 'Traditionele Amlou',
          unit: '250 g',
          desc: 'Rijke pasta van amandelen, olijfolie en honing.',
          price: 11.5,
        },
        {
          id: 'amlou-500g',
          category: 'amlou',
          categoryLabel: 'Amlou',
          name: 'Traditionele Amlou',
          unit: '500 g',
          desc: 'Familiepot, vers bereid.',
          price: 21.0,
          note: 'Familiepot',
        },
      ],
    },
    cart: {
      title: 'Jouw Bestelling',
      empty: 'Je winkelwagen is leeg',
      emptySub: 'Kies olijfolie, bergolijven, geroosterde amandelen of Amlou uit het assortiment.',
      total: 'Totaalbedrag',
      checkoutBtn: 'Bestelling afronden',
      pickupNotice: 'Je bestelling wordt overzichtelijk als WhatsApp-bericht voorbereid voor 06 18 87 55 58.',
      clearCart: 'Legen',
      itemLabel: 'product',
      itemsLabel: 'producten',
      viewCart: 'Bekijk winkelwagen',
      fulfillmentLabel: 'Levering',
      deliveryOption: 'Bezorgen',
      pickupOption: 'Afhalen',
      addressLabel: 'Bezorgadres *',
      addressPlaceholder: 'Straat + huisnummer, Postcode + Plaats',
      nameLabel: 'Naam *',
      customerNamePlaceholder: 'Jouw volledige naam',
      phoneLabel: 'Telefoonnummer',
      customerPhonePlaceholder: '06 ... (aanbevolen)',
      noteLabel: 'Opmerking',
      customerNotePlaceholder: 'Bijv. gewenste bezorgtijd (optioneel)',
      paymentLabel: 'Betaalmethode *',
      paymentBunqTitle: 'Direct online betalen via bunq.me (iDEAL / Kaart / Wero)',
      paymentBunqDesc: 'Direct afrekenen met automatisch ingevuld bedrag en bestelnummer.',
      paymentCashTitle: 'Contant bij bezorging / afhalen',
      paymentCashDesc: 'Betaal eenvoudig contant bij ontvangst.',
      errorNameRequired: 'Vul je naam in om door te gaan.',
      errorAddressRequired: 'Vul een volledig bezorgadres in (straat + huisnummer, postcode + plaats).',
      confirmOnlineTitle: 'Betaald & besteld!',
      confirmCashTitle: 'Bestelling klaar voor WhatsApp',
      confirmOnlineSub: 'Bedankt! Je bestelling is betaald en staat klaar om te versturen via WhatsApp.',
      confirmCashSub: 'Je besteloverzicht is geopend in WhatsApp. Werkt het niet automatisch? Gebruik de knop hieronder.',
      checkoutBtnBunq: 'Nu betalen via bunq.me',
      checkoutBtnCash: 'Bestelling versturen via WhatsApp',
      awaitingPaymentTitle: 'Betaling afronden via bunq.me',
      awaitingPaymentSub: 'De betaallink is geopend in een nieuw tabblad. Zodra je terugkomt na het betalen, sturen we je bestelling direct door naar WhatsApp.',
      confirmPaidBtn: 'Ik heb betaald — rond bestelling af',
      reopenPayLinkBtn: 'Betaallink opnieuw openen',
      paidAndOrderedTitle: 'Betaald & besteld!',
      paidAndOrderedSub: 'Bedankt! Je bestelling wordt nu doorgestuurd via WhatsApp.',
      orderIdLabel: 'Bestelnummer',
      openWhatsAppAgainBtn: 'Open WhatsApp opnieuw',
      sendWhatsAppBtn: 'Verstuur bestelling via WhatsApp',
      editOrderBtn: 'Gegevens aanpassen',
      newOrderBtn: 'Nieuwe bestelling starten',
      whatsappHint: 'Direct contact via WhatsApp: 06 18 87 55 58',
    },
    location: {
      kicker: 'Herkomst & Direct Bestellen',
      title: 'Regio Agourai · Meknes',
      desc: 'Onze olijfgaarden liggen op circa 800 meter hoogte in het heuvellandschap van Agourai, ten zuiden van Meknes. Een gebied dat al generaties bekendstaat om zijn pure olijfolie en stevige bergamandelen.',
      regionTitle: 'Direct contact & bestellingen',
      regionDesc: 'Heb je vragen over een bestelling, grote aantallen of afhalen? Stuur gerust een bericht of scan de QR-code.',
      scanTitle: 'Scan voor WhatsApp',
      scanSub: 'Direct chatten met 06 18 87 55 58',
      scanBtn: 'Open WhatsApp (06 18 87 55 58)',
      openMaps: 'Bekijk Agourai op Google Maps',
      coords: 'Regio: Agourai · Meknes-Tafilalet, Marokko (33.6350° N, 5.5820° W)',
      limitedBanner: 'Let op: beperkte seizoensvoorraad beschikbaar — OP = OP.',
    },
    footer: {
      harvestLabel: 'Oogst & Herkomst',
      harvestText: 'Agourai gebergte, regio Meknes · 100% biologisch & koud geperst',
      contactLabel: 'Bestellen & Contact',
      contactText: 'WhatsApp: 06 18 87 55 58 · Website: wewwesoil.com',
      guaranteeLabel: 'Kwaliteitsbelofte',
      guaranteeText: 'Onversneden extra vierge olijfolie en verse ambachtelijke streekproducten uit één seizoensoogst. Beperkte voorraad (OP = OP).',
      copyright: 'WEWWES Olive Oil · wewwesoil.com. Alle rechten voorbehouden.',
    },
  },
  en: {
    brand: {
      ...SHARED_BRAND,
      tagline: '100% Organic · Cold Pressed · Agourai / Meknes Region',
      origin: 'Agourai Mountains · Meknes, Morocco',
    },
    nav: {
      home: 'Home',
      about: 'Our Story',
      menu: 'Products',
      location: 'Origin & Order',
      cart: 'Cart',
    },
    hero: {
      kicker: 'Agourai, Meknes Region · Limited Harvest (While Stocks Last)',
      title: 'Pure from the Agourai mountains.',
      tagline: 'WEWWES Extra Virgin Olive Oil & Artisanal Pantry Goods',
      subtitle:
        'Sourced directly from family-tended groves in the Agourai hills near Meknes, Morocco. Cold-pressed, 100% organic, and bottled without middlemen.',
      menuBtn: 'Explore products',
      whatsappBtn: 'Order on WhatsApp',
      highlights: [
        { value: '100%', label: 'Organic farming' },
        { value: 'Cold', label: 'First cold press' },
        { value: 'Agourai', label: 'Meknes highlands' },
        { value: 'Limited', label: 'Seasonal stock' },
      ],
    },
    about: {
      kicker: 'Direct from nature',
      title: 'From the sun-drenched slopes of Agourai to your table.',
      content:
        'In the hills surrounding Agourai in the Meknes region, ancient olive trees thrive in mineral-rich mountain soil. Hand-harvested olives are cold-pressed immediately to preserve their vibrant green character, peppery finish, and natural antioxidants.',
      secondaryContent:
        'Alongside our extra virgin olive oil, each harvest yields small batches of cured mountain olives, crisp roasted almonds, and stone-ground traditional Amlou. Because we work with a single annual harvest, stock is strictly limited.',
      pillars: [
        {
          title: '100% Organic',
          desc: 'Cultivated naturally in the clean mountain air of Agourai without synthetic pesticides.',
        },
        {
          title: 'Cold Pressed',
          desc: 'Low-temperature mechanical extraction preserving aroma, polyphenols, and depth of flavor.',
        },
        {
          title: 'Small Batch Harvest',
          desc: 'Every bottle, tin, and jar comes directly from our seasonal harvest. Once sold out, it is gone.',
        },
        {
          title: 'Direct Ordering',
          desc: 'Simple, personal ordering via WhatsApp on 06 18 87 55 58 with clear pricing.',
        },
      ],
      harvestTitle: 'Current seasonal harvest in stock',
      harvestDesc:
        'Order 1L bottles, 5L value tins, mountain olives, roasted almonds, and fresh Amlou while supplies last.',
    },
    menu: {
      kicker: 'Seasonal Harvest · wewwesoil.com',
      title: 'Our Collection',
      subtitle: 'All prices in EUR (€). Add products to your cart and send your order directly via WhatsApp.',
      allTab: 'All',
      categories: {
        'olive-oil': 'Olive Oil',
        olives: 'Olives',
        almonds: 'Almonds',
        amlou: 'Amlou',
      },
      currency: '€',
      addToCart: 'Add to cart',
      addedFeedback: 'Added',
      quickWhatsApp: 'Order via WhatsApp',
      limitedNotice: 'Limited harvest stock · While supplies last',
      items: [
        {
          id: 'olive-oil-1l',
          category: 'olive-oil',
          categoryLabel: 'Olive Oil',
          name: 'WEWWES Extra Virgin Olive Oil',
          unit: '1 Liter',
          desc: '100% organic, cold pressed, Meknes / Agourai region.',
          price: 9.0,
          note: 'First press',
        },
        {
          id: 'olive-oil-5l',
          category: 'olive-oil',
          categoryLabel: 'Olive Oil',
          name: 'WEWWES Extra Virgin Olive Oil',
          unit: '5 Liter',
          desc: 'Value pack, cold pressed, limited harvest stock.',
          price: 42.5,
          note: 'Limited stock',
        },
        {
          id: 'olives-green-500g',
          category: 'olives',
          categoryLabel: 'Olives',
          name: 'Green Mountain Olives',
          unit: '500 g',
          desc: 'Naturally cured, rich full-bodied flavor.',
          price: 5.5,
        },
        {
          id: 'olives-mix-500g',
          category: 'olives',
          categoryLabel: 'Olives',
          name: 'Black & Green Olive Mix',
          unit: '500 g',
          desc: 'Artisanally seasoned with Mediterranean herbs.',
          price: 6.0,
        },
        {
          id: 'almonds-natural-500g',
          category: 'almonds',
          categoryLabel: 'Almonds',
          name: 'Roasted Almonds Natural',
          unit: '500 g',
          desc: 'Crisply roasted, pure mountain almonds.',
          price: 8.5,
        },
        {
          id: 'almonds-salted-500g',
          category: 'almonds',
          categoryLabel: 'Almonds',
          name: 'Roasted Almonds Lightly Salted',
          unit: '500 g',
          desc: 'Full-bodied crunch alongside tea or aperitif.',
          price: 8.95,
        },
        {
          id: 'amlou-250g',
          category: 'amlou',
          categoryLabel: 'Amlou',
          name: 'Traditional Amlou',
          unit: '250 g',
          desc: 'Rich artisanal spread of almonds, olive oil, and honey.',
          price: 11.5,
        },
        {
          id: 'amlou-500g',
          category: 'amlou',
          categoryLabel: 'Amlou',
          name: 'Traditional Amlou',
          unit: '500 g',
          desc: 'Family jar, freshly prepared in small batches.',
          price: 21.0,
          note: 'Family jar',
        },
      ],
    },
    cart: {
      title: 'Your Order',
      empty: 'Your cart is empty',
      emptySub: 'Select olive oil, mountain olives, roasted almonds, or Amlou from the collection.',
      total: 'Total Amount',
      checkoutBtn: 'Complete Order',
      pickupNotice: 'Your itemized order will be sent via WhatsApp to 06 18 87 55 58.',
      clearCart: 'Clear',
      itemLabel: 'item',
      itemsLabel: 'items',
      viewCart: 'View cart',
      fulfillmentLabel: 'Fulfillment',
      deliveryOption: 'Delivery',
      pickupOption: 'Pickup',
      addressLabel: 'Delivery Address *',
      addressPlaceholder: 'Street + house number, Postal code + City',
      nameLabel: 'Name *',
      customerNamePlaceholder: 'Your full name',
      phoneLabel: 'Phone Number',
      customerPhonePlaceholder: '06 ... (recommended)',
      noteLabel: 'Order Note',
      customerNotePlaceholder: 'E.g. preferred delivery time (optional)',
      paymentLabel: 'Payment Method *',
      paymentBunqTitle: 'Pay online via bunq.me (iDEAL / Card / Wero)',
      paymentBunqDesc: 'Instant checkout with pre-filled amount and order number.',
      paymentCashTitle: 'Cash on delivery / pickup',
      paymentCashDesc: 'Pay easily in cash upon receipt.',
      errorNameRequired: 'Please enter your name to continue.',
      errorAddressRequired: 'Please enter a complete delivery address.',
      confirmOnlineTitle: 'Paid & ordered!',
      confirmCashTitle: 'Order ready for WhatsApp',
      confirmOnlineSub: 'Thank you! Your order is paid and ready to forward via WhatsApp.',
      confirmCashSub: 'Your order summary has been prepared for WhatsApp. If it did not open automatically, click below.',
      checkoutBtnBunq: 'Pay now via bunq.me',
      checkoutBtnCash: 'Send order via WhatsApp',
      awaitingPaymentTitle: 'Complete payment via bunq.me',
      awaitingPaymentSub: 'The payment link has opened in a new tab. Once you return after paying, your order will be forwarded to WhatsApp.',
      confirmPaidBtn: 'I have paid — complete order',
      reopenPayLinkBtn: 'Reopen payment link',
      paidAndOrderedTitle: 'Paid & ordered!',
      paidAndOrderedSub: 'Thank you! Your paid order is now being forwarded via WhatsApp.',
      orderIdLabel: 'Order ID',
      openWhatsAppAgainBtn: 'Open WhatsApp again',
      sendWhatsAppBtn: 'Send order via WhatsApp',
      editOrderBtn: 'Edit details',
      newOrderBtn: 'Start new order',
      whatsappHint: 'Direct WhatsApp contact: 06 18 87 55 58',
    },
    location: {
      kicker: 'Origin & Direct Ordering',
      title: 'Agourai · Meknes Region',
      desc: 'Our groves sit at roughly 800 meters elevation in the Agourai foothills south of Meknes, renowned for generations for balanced, aromatic extra virgin olive oil and mountain almonds.',
      regionTitle: 'Direct inquiries & orders',
      regionDesc: 'Questions about delivery, bulk orders, or pickup? Message us directly or scan the QR code.',
      scanTitle: 'Scan for WhatsApp',
      scanSub: 'Chat directly with 06 18 87 55 58',
      scanBtn: 'Open WhatsApp (06 18 87 55 58)',
      openMaps: 'View Agourai on Google Maps',
      coords: 'Region: Agourai · Meknes-Tafilalet, Morocco (33.6350° N, 5.5820° W)',
      limitedBanner: 'Limited seasonal harvest available — while stocks last.',
    },
    footer: {
      harvestLabel: 'Harvest & Origin',
      harvestText: 'Agourai mountains, Meknes region · 100% organic & cold pressed',
      contactLabel: 'Order & Contact',
      contactText: 'WhatsApp: 06 18 87 55 58 · Website: wewwesoil.com',
      guaranteeLabel: 'Quality Promise',
      guaranteeText: 'Single-origin extra virgin olive oil and freshly prepared artisanal pantry staples. Limited seasonal supply.',
      copyright: 'WEWWES Olive Oil · wewwesoil.com. All rights reserved.',
    },
  },
  fr: {
    brand: {
      ...SHARED_BRAND,
      tagline: '100% Biologique · Pressée à Froid · Région Agourai / Meknès',
      origin: 'Montagnes d\'Agourai · Meknès, Maroc',
    },
    nav: {
      home: 'Accueil',
      about: 'Notre Histoire',
      menu: 'Produits',
      location: 'Origine & Commande',
      cart: 'Panier',
    },
    hero: {
      kicker: 'Agourai, région de Meknès · Récolte limitée',
      title: 'Pur et authentique des montagnes d\'Agourai.',
      tagline: 'Huile d\'Olive Extra Vierge WEWWES & Produits du Terroir',
      subtitle:
        'En provenance directe des oliveraies d\'Agourai près de Meknès. Pressée à froid, 100% biologique et préparée en petites séries sans intermédiaires.',
      menuBtn: 'Voir les produits',
      whatsappBtn: 'Commander sur WhatsApp',
      highlights: [
        { value: '100%', label: 'Agriculture biologique' },
        { value: 'À froid', label: 'Première pression' },
        { value: 'Agourai', label: 'Région de Meknès' },
        { value: 'Limité', label: 'Stock saisonnier' },
      ],
    },
    about: {
      kicker: 'Directement de la nature',
      title: 'Des collines ensoleillées d\'Agourai jusqu\'à votre table.',
      content:
        'Sur les hauteurs d\'Agourai, dans la région de Meknès, nos oliviers poussent dans une terre calcaire riche en minéraux. Les olives cueillies à la main sont pressées à froid immédiatement pour préserver leurs arômes fruités et leurs antioxydants naturels.',
      secondaryContent:
        'En plus de notre huile d\'olive extra vierge, nous proposons chaque saison des olives de montagne, des amandes grillées croquantes et de l\'Amlou traditionnel préparé frais. Stock limité selon la récolte.',
      pillars: [
        {
          title: '100% Biologique',
          desc: 'Cultivé naturellement sans engrais chimiques ni pesticides au cœur des montagnes d\'Agourai.',
        },
        {
          title: 'Pressée à Froid',
          desc: 'Extraction mécanique à basse température garantissant finesse, fraîcheur et pureté.',
        },
        {
          title: 'Récolte Limitée',
          desc: 'Chaque bouteille, bidon et pot provient de la récolte de la saison. Jusqu\'à épuisement du stock.',
        },
        {
          title: 'Commande Directe',
          desc: 'Commandez facilement par WhatsApp au 06 18 87 55 58, sans complications.',
        },
      ],
      harvestTitle: 'Récolte saisonnière disponible',
      harvestDesc:
        'Commandez vos bouteilles de 1 L, bidons économiques de 5 L, olives, amandes et Amlou tant qu\'il en reste.',
    },
    menu: {
      kicker: 'Collection de Saison · wewwesoil.com',
      title: 'Notre Gamme',
      subtitle: 'Prix en euros (€). Ajoutez vos produits au panier et envoyez votre commande directement sur WhatsApp.',
      allTab: 'Tout',
      categories: {
        'olive-oil': 'Huile d\'olive',
        olives: 'Olives',
        almonds: 'Amandes',
        amlou: 'Amlou',
      },
      currency: '€',
      addToCart: 'Ajouter au panier',
      addedFeedback: 'Ajouté',
      quickWhatsApp: 'Commander via WhatsApp',
      limitedNotice: 'Stock limité · Jusqu\'à épuisement',
      items: [
        {
          id: 'olive-oil-1l',
          category: 'olive-oil',
          categoryLabel: 'Huile d\'olive',
          name: 'Huile d\'Olive Extra Vierge WEWWES',
          unit: '1 Litre',
          desc: '100% biologique, pressée à froid, région Meknès / Agourai.',
          price: 9.0,
          note: 'Première pression',
        },
        {
          id: 'olive-oil-5l',
          category: 'olive-oil',
          categoryLabel: 'Huile d\'olive',
          name: 'Huile d\'Olive Extra Vierge WEWWES',
          unit: '5 Litres',
          desc: 'Format économique, pressée à froid, stock limité.',
          price: 42.5,
          note: 'Stock limité',
        },
        {
          id: 'olives-green-500g',
          category: 'olives',
          categoryLabel: 'Olives',
          name: 'Olives Vertes de Montagne',
          unit: '500 g',
          desc: 'Mûries naturellement, goût riche et authentique.',
          price: 5.5,
        },
        {
          id: 'olives-mix-500g',
          category: 'olives',
          categoryLabel: 'Olives',
          name: 'Mélange d\'Olives Noires & Vertes',
          unit: '500 g',
          desc: 'Préparation artisanale aux herbes aromatiques.',
          price: 6.0,
        },
        {
          id: 'almonds-natural-500g',
          category: 'almonds',
          categoryLabel: 'Amandes',
          name: 'Amandes Grillées Nature',
          unit: '500 g',
          desc: 'Croquantes, grillées doucement et pures.',
          price: 8.5,
        },
        {
          id: 'almonds-salted-500g',
          category: 'almonds',
          categoryLabel: 'Amandes',
          name: 'Amandes Grillées Légèrement Salées',
          unit: '500 g',
          desc: 'Saveur généreuse parfaite avec le thé ou à l\'apéritif.',
          price: 8.95,
        },
        {
          id: 'amlou-250g',
          category: 'amlou',
          categoryLabel: 'Amlou',
          name: 'Amlou Traditionnel',
          unit: '250 g',
          desc: 'Pâte onctueuse d\'amandes, huile d\'olive et miel.',
          price: 11.5,
        },
        {
          id: 'amlou-500g',
          category: 'amlou',
          categoryLabel: 'Amlou',
          name: 'Amlou Traditionnel',
          unit: '500 g',
          desc: 'Pot familial, préparé frais.',
          price: 21.0,
          note: 'Pot familial',
        },
      ],
    },
    cart: {
      title: 'Votre Commande',
      empty: 'Votre panier est vide',
      emptySub: 'Choisissez notre huile d\'olive, olives, amandes grillées ou Amlou dans le catalogue.',
      total: 'Montant Total',
      checkoutBtn: 'Finaliser la commande',
      pickupNotice: 'Votre commande détaillée sera envoyée par WhatsApp au 06 18 87 55 58.',
      clearCart: 'Vider',
      itemLabel: 'article',
      itemsLabel: 'articles',
      viewCart: 'Voir le panier',
      fulfillmentLabel: 'Réception',
      deliveryOption: 'Livraison',
      pickupOption: 'Retrait',
      addressLabel: 'Adresse de livraison *',
      addressPlaceholder: 'Rue + numéro, Code postal + Ville',
      nameLabel: 'Nom *',
      customerNamePlaceholder: 'Votre nom complet',
      phoneLabel: 'Téléphone',
      customerPhonePlaceholder: '06 ... (recommandé)',
      noteLabel: 'Remarque',
      customerNotePlaceholder: 'Ex. créneau souhaité (optionnel)',
      paymentLabel: 'Mode de paiement *',
      paymentBunqTitle: 'Payer en ligne via bunq.me (iDEAL / Carte / Wero)',
      paymentBunqDesc: 'Paiement rapide avec montant et numéro de commande pré-remplis.',
      paymentCashTitle: 'En espèces à la livraison / au retrait',
      paymentCashDesc: 'Payez simplement en espèces à la réception.',
      errorNameRequired: 'Veuillez saisir votre nom pour continuer.',
      errorAddressRequired: 'Veuillez saisir votre adresse de livraison complète.',
      confirmOnlineTitle: 'Payé & commandé !',
      confirmCashTitle: 'Commande prête pour WhatsApp',
      confirmOnlineSub: 'Merci ! Votre commande est payée et prête à être envoyée sur WhatsApp.',
      confirmCashSub: 'Votre récapitulatif est prêt sur WhatsApp. S\'il ne s\'est pas ouvert automatiquement, cliquez ci-dessous.',
      checkoutBtnBunq: 'Payer via bunq.me',
      checkoutBtnCash: 'Envoyer sur WhatsApp',
      awaitingPaymentTitle: 'Finaliser le paiement via bunq.me',
      awaitingPaymentSub: 'Le lien de paiement s\'est ouvert dans un nouvel onglet. Dès votre retour, la commande sera transmise sur WhatsApp.',
      confirmPaidBtn: 'J\'ai payé — finaliser la commande',
      reopenPayLinkBtn: 'Rouvrir le lien de paiement',
      paidAndOrderedTitle: 'Payé & commandé !',
      paidAndOrderedSub: 'Merci ! Votre commande payée est prête sur WhatsApp.',
      orderIdLabel: 'Numéro de commande',
      openWhatsAppAgainBtn: 'Rouvrir WhatsApp',
      sendWhatsAppBtn: 'Envoyer sur WhatsApp',
      editOrderBtn: 'Modifier les détails',
      newOrderBtn: 'Nouvelle commande',
      whatsappHint: 'Contact direct WhatsApp : 06 18 87 55 58',
    },
    location: {
      kicker: 'Origine & Commande Directe',
      title: 'Région Agourai · Meknès',
      desc: 'Nos vergers sont situés à environ 800 mètres d\'altitude dans les collines d\'Agourai au sud de Meknès, réputées depuis des générations pour leur huile d\'olive pure et leurs amandes.',
      regionTitle: 'Contact direct & commandes',
      regionDesc: 'Une question sur la livraison ou une commande spéciale ? Écrivez-nous directement ou scannez le QR code.',
      scanTitle: 'Scanner pour WhatsApp',
      scanSub: 'Discussion directe au 06 18 87 55 58',
      scanBtn: 'Ouvrir WhatsApp (06 18 87 55 58)',
      openMaps: 'Voir Agourai sur Google Maps',
      coords: 'Région : Agourai · Meknès-Tafilalet, Maroc (33.6350° N, 5.5820° O)',
      limitedBanner: 'Stock saisonnier limité — jusqu\'à épuisement.',
    },
    footer: {
      harvestLabel: 'Récolte & Origine',
      harvestText: 'Montagnes d\'Agourai, région de Meknès · 100% bio & pressée à froid',
      contactLabel: 'Commande & Contact',
      contactText: 'WhatsApp : 06 18 87 55 58 · Site : wewwesoil.com',
      guaranteeLabel: 'Engagement Qualité',
      guaranteeText: 'Huile d\'olive extra vierge pure et produits artisanaux issus d\'une seule récolte saisonnière. Stock limité.',
      copyright: 'WEWWES Olive Oil · wewwesoil.com. Tous droits réservés.',
    },
  },
  ar: {
    brand: {
      ...SHARED_BRAND,
      tagline: 'عضوي 100% · معصور على البارد · جبال أكوراي / مكناس',
      origin: 'جبال أكوراي · جهة مكناس، المغرب',
    },
    nav: {
      home: 'الرئيسية',
      about: 'قصتنا',
      menu: 'المنتجات',
      location: 'المصدر والطلب',
      cart: 'السلة',
    },
    hero: {
      kicker: 'أكوراي، جهة مكناس · كمية محدودة حتى نفاذ المخزون',
      title: 'نقاء طبيعي من جبال أكوراي.',
      tagline: 'زيت زيتون WEWWES البكر الممتاز ومنتجات طبيعية أصيلة',
      subtitle:
        'مباشرة من بساتين الزيتون في مرتفعات أكوراي قرب مكناس. معصور على البارد، عضوي 100%، ومعبأ بعناية دون وسطاء.',
      menuBtn: 'تصفح المنتجات',
      whatsappBtn: 'اطلب عبر واتساب',
      highlights: [
        { value: '100%', label: 'زراعة عضوية' },
        { value: 'على البارد', label: 'عصرة أولى' },
        { value: 'أكوراي', label: 'مرتفعات مكناس' },
        { value: 'كمية محدودة', label: 'محصول الموسم' },
      ],
    },
    about: {
      kicker: 'مباشرة من الطبيعة',
      title: 'من سفوح أكوراي المشمسة إلى مائدتك.',
      content:
        'في تلال أكوراي بجهة مكناس، تنمو أشجار الزيتون المعمرة في تربة جبلية غنية بالمعادن. تُقطف الثمار يدوياً وتُعصر على البارد فوراً للحفاظ على النكهة الغنية واللون الأخضر الطبيعي ومضادات الأكسدة.',
      secondaryContent:
        'إلى جانب زيت الزيتون البكر الممتاز، نوفر كل موسم كمية محدودة من زيتون الجبل، اللوز المحمص المقرمش، وأملو التقليدي الطازج. لأننا نعتمد على محصول واحد سنوياً، فالكمية محدودة جداً.',
      pillars: [
        {
          title: 'عضوي 100%',
          desc: 'يُزرع طبيعياً بدون أسمدة أو مبيدات كيميائية في هواء جبال أكوراي النقي.',
        },
        {
          title: 'معصور على البارد',
          desc: 'استخلاص ميكانيكي في درجة حرارة منخفضة للحفاظ على الجودة والطعم الأصيل.',
        },
        {
          title: 'مخزون موسمي محدود',
          desc: 'كل قنينة وعبوة تأتي من محصول هذا الموسم فقط، حتى نفاذ الكمية.',
        },
        {
          title: 'تواصل مباشر',
          desc: 'اطلب بسهولة ومباشرة عبر واتساب على الرقم 06 18 87 55 58.',
        },
      ],
      harvestTitle: 'محصول الموسم متوفر الآن',
      harvestDesc:
        'اطلب قنينات 1 لتر، عبوات 5 لتر الاقتصادية، الزيتون الجبلي، اللوز المحمص وأملو التقليدي قبل نفاذ الكمية.',
    },
    menu: {
      kicker: 'منتجات الموسم · wewwesoil.com',
      title: 'تشكيلة المنتجات',
      subtitle: 'الأسعار باليورو (€). أضف منتجاتك إلى السلة وأرسل طلبك مباشرة عبر واتساب.',
      allTab: 'الكل',
      categories: {
        'olive-oil': 'زيت الزيتون',
        olives: 'الزيتون',
        almonds: 'اللوز',
        amlou: 'أملو',
      },
      currency: '€',
      addToCart: 'أضف إلى السلة',
      addedFeedback: 'تمت الإضافة',
      quickWhatsApp: 'طلب عبر واتساب',
      limitedNotice: 'كمية محدودة · حتى نفاذ المخزون',
      items: [
        {
          id: 'olive-oil-1l',
          category: 'olive-oil',
          categoryLabel: 'زيت الزيتون',
          name: 'زيت زيتون WEWWES بكر ممتاز',
          unit: '1 لتر',
          desc: 'عضوي 100%، معصور على البارد، جهة مكناس / أكوراي.',
          price: 9.0,
          note: 'عصرة أولى',
        },
        {
          id: 'olive-oil-5l',
          category: 'olive-oil',
          categoryLabel: 'زيت الزيتون',
          name: 'زيت زيتون WEWWES بكر ممتاز',
          unit: '5 لتر',
          desc: 'عبوة اقتصادية، معصور على البارد، كمية محدودة.',
          price: 42.5,
          note: 'كمية محدودة',
        },
        {
          id: 'olives-green-500g',
          category: 'olives',
          categoryLabel: 'الزيتون',
          name: 'زيتون جبلي أخضر',
          unit: '500 غ',
          desc: 'منضج طبيعياً بنكهة غنية وأصيلة.',
          price: 5.5,
        },
        {
          id: 'olives-mix-500g',
          category: 'olives',
          categoryLabel: 'الزيتون',
          name: 'خليط الزيتون الأسود والأخضر',
          unit: '500 غ',
          desc: 'محضر تقليدياً مع الأعشاب الطبيعية.',
          price: 6.0,
        },
        {
          id: 'almonds-natural-500g',
          category: 'almonds',
          categoryLabel: 'اللوز',
          name: 'لوز محمص طبيعي',
          unit: '500 غ',
          desc: 'محمص ومقرمش بنكهة نقية.',
          price: 8.5,
        },
        {
          id: 'almonds-salted-500g',
          category: 'almonds',
          categoryLabel: 'اللوز',
          name: 'لوز محمص مملح قليلاً',
          unit: '500 غ',
          desc: 'مذاق رائع للتقديم مع الشاي أو الضيافة.',
          price: 8.95,
        },
        {
          id: 'amlou-250g',
          category: 'amlou',
          categoryLabel: 'أملو',
          name: 'أملو تقليدي',
          unit: '250 غ',
          desc: 'كريمة غنية من اللوز وزيت الزيتون والعسل.',
          price: 11.5,
        },
        {
          id: 'amlou-500g',
          category: 'amlou',
          categoryLabel: 'أملو',
          name: 'أملو تقليدي',
          unit: '500 غ',
          desc: 'عبوة عائلية، محضرة طازجة.',
          price: 21.0,
          note: 'عبوة عائلية',
        },
      ],
    },
    cart: {
      title: 'سلة الطلبات',
      empty: 'سلتك فارغة حالياً',
      emptySub: 'اختر زيت الزيتون أو الزيتون أو اللوز أو أملو من التشكيلة أعلاه.',
      total: 'المجموع الإجمالي',
      checkoutBtn: 'إتمام الطلب',
      pickupNotice: 'سيتم إرسال تفاصيل طلبك عبر واتساب إلى الرقم 06 18 87 55 58.',
      clearCart: 'تفريغ',
      itemLabel: 'منتج',
      itemsLabel: 'منتجات',
      viewCart: 'عرض السلة',
      fulfillmentLabel: 'طريقة الاستلام',
      deliveryOption: 'توصيل',
      pickupOption: 'استلام',
      addressLabel: 'عنوان التوصيل *',
      addressPlaceholder: 'الشارع ورقم المنزل، الرمز البريدي والمدينة',
      nameLabel: 'الاسم *',
      customerNamePlaceholder: 'الاسم الكامل',
      phoneLabel: 'رقم الهاتف',
      customerPhonePlaceholder: '06 ... (اختياري)',
      noteLabel: 'ملاحظة',
      customerNotePlaceholder: 'مثال: وقت التوصيل المفضل (اختياري)',
      paymentLabel: 'طريقة الدفع *',
      paymentBunqTitle: 'الدفع الإلكتروني عبر bunq.me (iDEAL / بطاقة / Wero)',
      paymentBunqDesc: 'دفع فوري مع تعبئة المبلغ ورقم الطلب تلقائياً.',
      paymentCashTitle: 'الدفع نقداً عند التوصيل أو الاستلام',
      paymentCashDesc: 'ادفع نقداً بكل سهولة عند الاستلام.',
      errorNameRequired: 'يرجى إدخال اسمك للمتابعة.',
      errorAddressRequired: 'يرجى إدخال عنوان التوصيل بالكامل.',
      confirmOnlineTitle: 'تم الدفع والطلب!',
      confirmCashTitle: 'الطلب جاهز عبر واتساب',
      confirmOnlineSub: 'شكراً لك! تم دفع طلبك وهو جاهز للإرسال عبر واتساب.',
      confirmCashSub: 'تم تجهيز ملخص طلبك لواتساب. إذا لم يفتح تلقائياً، اضغط على الزر أدناه.',
      checkoutBtnBunq: 'ادفع الآن عبر bunq.me',
      checkoutBtnCash: 'إرسال الطلب عبر واتساب',
      awaitingPaymentTitle: 'أكمل الدفع عبر bunq.me',
      awaitingPaymentSub: 'تم فتح رابط الدفع في نافذة جديدة. فور عودتك بعد الدفع سيتم تحويل الطلب إلى واتساب.',
      confirmPaidBtn: 'لقد دفعت — إتمام الطلب',
      reopenPayLinkBtn: 'إعادة فتح رابط الدفع',
      paidAndOrderedTitle: 'تم الدفع والطلب!',
      paidAndOrderedSub: 'شكراً لك! يتم الآن تحويل طلبك المدفوع إلى واتساب.',
      orderIdLabel: 'رقم الطلب',
      openWhatsAppAgainBtn: 'فتح واتساب مرة أخرى',
      sendWhatsAppBtn: 'إرسال الطلب عبر واتساب',
      editOrderBtn: 'تعديل البيانات',
      newOrderBtn: 'بدء طلب جديد',
      whatsappHint: 'تواصل مباشر عبر واتساب: 06 18 87 55 58',
    },
    location: {
      kicker: 'المصدر والطلب المباشر',
      title: 'منطقة أكوراي · مكناس',
      desc: 'تقع بساتيننا على ارتفاع يقارب 800 متر في سفوح أكوراي جنوب مكناس، وهي منطقة مشهورة منذ أجيال بجودة زيتونها وزيتها الصافي ولوزها الجبلي.',
      regionTitle: 'تواصل مباشر للطلبات',
      regionDesc: 'هل لديك استفسار عن التوصيل أو طلبات خاصة؟ تواصل معنا مباشرة أو امسح رمز الاستجابة السريعة.',
      scanTitle: 'امسح للتواصل عبر واتساب',
      scanSub: 'محادثة مباشرة مع 06 18 87 55 58',
      scanBtn: 'فتح واتساب (06 18 87 55 58)',
      openMaps: 'عرض أكوراي على خرائط جوجل',
      coords: 'المنطقة: أكوراي · مكناس تافيلالت، المغرب (33.6350° N, 5.5820° W)',
      limitedBanner: 'تنبيه: كمية موسمية محدودة — حتى نفاذ المخزون.',
    },
    footer: {
      harvestLabel: 'المحصول والمصدر',
      harvestText: 'جبال أكوراي، جهة مكناس · عضوي 100% ومعصور على البارد',
      contactLabel: 'الطلب والتواصل',
      contactText: 'واتساب: 06 18 87 55 58 · الموقع: wewwesoil.com',
      guaranteeLabel: 'ضمان الجودة',
      guaranteeText: 'زيت زيتون بكر ممتاز ومنتجات بلدية طازجة من محصول موسمي واحد. الكمية محدودة.',
      copyright: 'WEWWES Olive Oil · wewwesoil.com. جميع الحقوق محفوظة.',
    },
  },
  tzm: {
    brand: {
      ...SHARED_BRAND,
      tagline: '100% ⴰⴳⴰⵎⴰⵏ · ⵉⵜⵜⵓⵥⵎⴰ ⵙ ⵓⵙⵎⵎⴰⴹ · ⴰⴳⵓⵔⴰⵢ / ⵎⴽⵏⴰⵙ',
      origin: 'ⵉⴷⵔⴰⵔⵏ ⵏ ⴰⴳⵓⵔⴰⵢ · ⵎⴽⵏⴰⵙ, ⵍⵎⵖⵔⵉⴱ',
    },
    nav: {
      home: 'ⴰⵙⵏⵓⴱⴳ',
      about: 'ⵜⴰⵏⴼⵓⵙⵜ ⵏⵏⵖ',
      menu: 'ⵉⴼⴰⵔⵉⵙⵏ',
      location: 'ⴰⵏⵙⴰ ⴷ ⵜⵓⵜⵜⵔⴰ',
      cart: 'ⵜⴰⵙⴽⵉⵔⵜ',
    },
    hero: {
      kicker: 'ⴰⴳⵓⵔⴰⵢ, ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⵎⴽⵏⴰⵙ · ⵜⴰⵎⵙⴰⵖⵜ ⵉⴷⵔⵓⵙⵏ',
      title: 'ⴰⵣⴰⵜⵉⵎ ⴰⵣⴷⴷⴰⴳ ⵙⴳ ⵉⴷⵔⴰⵔⵏ ⵏ ⴰⴳⵓⵔⴰⵢ.',
      tagline: 'WEWWES Extra Virgin Olive Oil · ⵉⴼⴰⵔⵉⵙⵏ ⵉⵏⴰⵙⵍⵉⵢⵏ',
      subtitle:
        'ⵙⴳ ⵉⵣⵉⵜⵉⵏⵏ ⵏ ⴰⴳⵓⵔⴰⵢ ⵜⴰⵎⴰ ⵏ ⵎⴽⵏⴰⵙ. ⵉⵜⵜⵓⵥⵎⴰ ⵙ ⵓⵙⵎⵎⴰⴹ, 100% ⴰⴳⴰⵎⴰⵏ, ⵡⴰⵔ ⵉⵎⵙⴰⵖⵏ ⵉⵏⴰⵎⵎⴰⵙⵏ.',
      menuBtn: 'ⵥⵕ ⵉⴼⴰⵔⵉⵙⵏ',
      whatsappBtn: 'ⵙⵓⵜⵔ ⴳ WhatsApp',
      highlights: [
        { value: '100%', label: 'ⴰⴳⴰⵎⴰⵏ' },
        { value: 'ⴰⵙⵎⵎⴰⴹ', label: 'ⵜⴰⵥⵎⵉⵜ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ' },
        { value: 'ⴰⴳⵓⵔⴰⵢ', label: 'ⵉⴷⵔⴰⵔⵏ ⵏ ⵎⴽⵏⴰⵙ' },
        { value: 'ⵉⴷⵔⵓⵙ', label: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⴷ' },
      ],
    },
    about: {
      kicker: 'ⵙⴳ ⵓⴳⴰⵎⴰ ⵙⵔⵉⴷ',
      title: 'ⵙⴳ ⵉⴷⵔⴰⵔⵏ ⵏ ⴰⴳⵓⵔⴰⵢ ⵖⵔ ⵜⴰⴷⴷⴰⵔⵜ ⵏⵏⵓⵏ.',
      content:
        'ⴳ ⵉⴷⵔⴰⵔⵏ ⵏ ⴰⴳⵓⵔⴰⵢ (ⵎⴽⵏⴰⵙ), ⵜⵜⵎⵖⴰⵢⵏⵜ ⵜⵣⵉⵜⵉⵏ ⵜⵉⵇⴱⵓⵔⵉⵏ ⴳ ⵡⴰⴽⴰⵍ ⵉⴼⴰⵍⴽⴰⵢⵏ. ⴰⵣⵎⵎⵓⵔ ⵉⵜⵜⵓⴼⵔⴰⵏ ⵙ ⵓⴼⵓⵙ ⵉⵜⵜⵓⵥⵎⴰ ⵙ ⵓⵙⵎⵎⴰⴹ ⵃⵎⴰ ⴰⴷ ⵢⵉⵍⵉ ⵓⴹⵓ ⵉⵥⵉⵍⵏ.',
      secondaryContent:
        'ⴰⴽⴷ ⵓⵣⴰⵜⵉⵎ, ⵏⴻⵙⵙⵓⴼⵖ ⴰⵣⵎⵎⵓⵔ ⵏ ⵓⴷⵔⴰⵔ, ⵍⵍⵓⵣ ⵉⴽⵏⴼⵏ ⴷ ⴰⵎⵍⵓ ⴰⵏⴰⵙⵍⵉ ⵙ ⵜⴰⵎⵎⵏⵜ. ⵜⴰⵎⵙⴰⵖⵜ ⵜⴷⵔⵓⵙ ⴽⵓ ⴰⵙⴳⴳⵯⴰⵙ.',
      pillars: [
        {
          title: '100% ⴰⴳⴰⵎⴰⵏ',
          desc: 'ⵡⴰⵔ ⵉⵙⴰⴼⴰⵔⵏ ⵉⴽⵉⵎⵉⵢⵏ ⴳ ⵓⵣⵡⵓ ⵉⵣⴷⴷⵉⴳⵏ ⵏ ⴰⴳⵓⵔⴰⵢ.',
        },
        {
          title: 'ⵜⴰⵥⵎⵉⵜ ⵙ ⵓⵙⵎⵎⴰⴹ',
          desc: 'ⵜⴰⵥⵎⵉⵜ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ ⵉⵜⵜⵓⵃⴹⴰⵏ ⴰⴹⵓ ⴷ ⵜⴷⵓⵙⵉ.',
        },
        {
          title: 'ⵜⴰⵎⵙⴰⵖⵜ ⵉⴷⵔⵓⵙⵏ',
          desc: 'ⴽⵓ ⵜⴰⵇⵔⵄⵜ ⵙⴳ ⵜⵎⴳⵔⴰ ⵏ ⵓⵙⴳⴳⵯⴰⵙ ⴰⴷ.',
        },
        {
          title: 'ⴰⵎⵢⴰⵡⴰⴹ ⵙ WhatsApp',
          desc: 'ⵙⵓⵜⵔ ⵙⵔⵉⴷ ⴳ 06 18 87 55 58.',
        },
      ],
      harvestTitle: 'ⵜⴰⵎⴳⵔⴰ ⵏ ⵓⵙⴳⴳⵯⴰⵙ ⵜⵍⵍⴰ ⴷⵖⵉ',
      harvestDesc: 'ⵙⵓⵜⵔ 1L, 5L, ⴰⵣⵎⵎⵓⵔ, ⵍⵍⵓⵣ ⴷ ⴰⵎⵍⵓ ⵓⵔⵜⴰ ⵉⵎⵎⵓⴷⴷⴰ.',
    },
    menu: {
      kicker: 'ⵉⴼⴰⵔⵉⵙⵏ ⵏ ⵜⵎⴳⵔⴰ · wewwesoil.com',
      title: 'ⵓⵎⵓⵖ ⵏ ⵉⴼⴰⵔⵉⵙⵏ',
      subtitle: 'ⴰⵜⵉⴳⵏ ⵙ ⵓⵔⵓ (€). ⵔⵏⵓ ⵖⵔ ⵜⵙⴽⵉⵔⵜ ⵜⴰⵣⵏⵜ ⵜⵓⵜⵜⵔⴰ ⴳ WhatsApp.',
      allTab: 'ⴰⴽⴽⵯ',
      categories: {
        'olive-oil': 'ⴰⵣⴰⵜⵉⵎ',
        olives: 'ⴰⵣⵎⵎⵓⵔ',
        almonds: 'ⵍⵍⵓⵣ',
        amlou: 'ⴰⵎⵍⵓ',
      },
      currency: '€',
      addToCart: 'ⵔⵏⵓ ⵖⵔ ⵜⵙⴽⵉⵔⵜ',
      addedFeedback: 'ⵉⵜⵜⵓⵔⵏⴰ',
      quickWhatsApp: 'ⵙⵓⵜⵔ ⴳ WhatsApp',
      limitedNotice: 'ⵜⴰⵎⵙⴰⵖⵜ ⵉⴷⵔⵓⵙⵏ',
      items: [
        {
          id: 'olive-oil-1l',
          category: 'olive-oil',
          categoryLabel: 'ⴰⵣⴰⵜⵉⵎ',
          name: 'WEWWES Extra Virgin Olive Oil',
          unit: '1 ⵍⵉⵜⵔ',
          desc: '100% ⴰⴳⴰⵎⴰⵏ, ⵉⵜⵜⵓⵥⵎⴰ ⵙ ⵓⵙⵎⵎⴰⴹ, ⵎⴽⵏⴰⵙ / ⴰⴳⵓⵔⴰⵢ.',
          price: 9.0,
          note: 'ⵜⴰⵥⵎⵉⵜ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ',
        },
        {
          id: 'olive-oil-5l',
          category: 'olive-oil',
          categoryLabel: 'ⴰⵣⴰⵜⵉⵎ',
          name: 'WEWWES Extra Virgin Olive Oil',
          unit: '5 ⵍⵉⵜⵔ',
          desc: 'ⵜⴰⴱⴰⵢⵜ ⵜⴰⵎⵇⵇⵔⴰⵏⵜ, ⵉⵜⵜⵓⵥⵎⴰ ⵙ ⵓⵙⵎⵎⴰⴹ, ⵜⴰⵎⵙⴰⵖⵜ ⵉⴷⵔⵓⵙⵏ.',
          price: 42.5,
          note: 'ⵜⴰⵎⵙⴰⵖⵜ ⵉⴷⵔⵓⵙⵏ',
        },
        {
          id: 'olives-green-500g',
          category: 'olives',
          categoryLabel: 'ⴰⵣⵎⵎⵓⵔ',
          name: 'ⴰⵣⵎⵎⵓⵔ ⴰⵣⴳⵣⴰⵡ ⵏ ⵓⴷⵔⴰⵔ',
          unit: '500 g',
          desc: 'ⵉⵏⵡⴰ ⵙ ⵓⴳⴰⵎⴰ, ⴰⴹⵓ ⵉⵖⵓⴷⴰⵏ.',
          price: 5.5,
        },
        {
          id: 'olives-mix-500g',
          category: 'olives',
          categoryLabel: 'ⴰⵣⵎⵎⵓⵔ',
          name: 'ⴰⵣⵎⵎⵓⵔ ⴰⴱⵔⴽⴰⵏ ⴷ ⵓⵣⴳⵣⴰⵡ',
          unit: '500 g',
          desc: 'ⵉⵜⵜⵓⵙⴽⴰⵔ ⵙ ⵜⵓⴳⴰ ⵜⵉⵏⴰⵙⵍⵉⵢⵉⵏ.',
          price: 6.0,
        },
        {
          id: 'almonds-natural-500g',
          category: 'almonds',
          categoryLabel: 'ⵍⵍⵓⵣ',
          name: 'ⵍⵍⵓⵣ ⵉⴽⵏⴼⵏ ⴰⴳⴰⵎⴰⵏ',
          unit: '500 g',
          desc: 'ⵉⴽⵏⴼ ⵉⵇⵇⵓⵔ, ⴰⵣⴷⴷⴰⴳ.',
          price: 8.5,
        },
        {
          id: 'almonds-salted-500g',
          category: 'almonds',
          categoryLabel: 'ⵍⵍⵓⵣ',
          name: 'ⵍⵍⵓⵣ ⵉⴽⵏⴼⵏ ⵙ ⵜⵉⵙⵏⵜ',
          unit: '500 g',
          desc: 'ⵉⴼⴰⵍⴽⴰⵢ ⴰⴽⴷ ⵡⴰⵜⴰⵢ.',
          price: 8.95,
        },
        {
          id: 'amlou-250g',
          category: 'amlou',
          categoryLabel: 'ⴰⵎⵍⵓ',
          name: 'ⴰⵎⵍⵓ ⴰⵏⴰⵙⵍⵉ',
          unit: '250 g',
          desc: 'ⵙ ⵍⵍⵓⵣ, ⴰⵣⴰⵜⵉⵎ ⵏ ⵓⵣⵎⵎⵓⵔ ⴷ ⵜⴰⵎⵎⵏⵜ.',
          price: 11.5,
        },
        {
          id: 'amlou-500g',
          category: 'amlou',
          categoryLabel: 'ⴰⵎⵍⵓ',
          name: 'ⴰⵎⵍⵓ ⴰⵏⴰⵙⵍⵉ',
          unit: '500 g',
          desc: 'ⵜⴰⵇⵔⵄⵜ ⵏ ⵜⵡⴰⵛⵓⵏⵜ, ⵉⵜⵜⵓⵙⴽⴰⵔ ⴷⵖⵉ.',
          price: 21.0,
          note: 'ⵜⴰⵡⴰⵛⵓⵏⵜ',
        },
      ],
    },
    cart: {
      title: 'ⵜⴰⵙⴽⵉⵔⵜ ⵏⵏⴽ',
      empty: 'ⵜⴰⵙⴽⵉⵔⵜ ⵜⵅⵡⴰ',
      emptySub: 'ⵙⵜⵉ ⴰⵣⴰⵜⵉⵎ, ⴰⵣⵎⵎⵓⵔ, ⵍⵍⵓⵣ ⵏⵖ ⴰⵎⵍⵓ ⵙⴳ ⵓⵎⵓⵖ.',
      total: 'ⴰⵜⵉⴳ ⴰⵎⵖⵔⵓⴷ',
      checkoutBtn: 'ⵙⵎⵓⵏ ⵜⵓⵜⵜⵔⴰ',
      pickupNotice: 'ⴰⴷ ⵉⵜⵜⵓⵣⵏ ⵓⵎⵓⵖ ⵏⵏⴽ ⵖⵔ 06 18 87 55 58 ⴳ WhatsApp.',
      clearCart: 'ⵙⵙⴼⴹ',
      itemLabel: 'ⴰⴼⴰⵔⵉⵙ',
      itemsLabel: 'ⵉⴼⴰⵔⵉⵙⵏ',
      viewCart: 'ⵥⵕ ⵜⴰⵙⴽⵉⵔⵜ',
      fulfillmentLabel: 'ⴰⵙⵏⵓⴱⴳ',
      deliveryOption: 'ⴰⵙⵉⵡⴹ',
      pickupOption: 'ⴰⵙⵏⵓⴱⴳ',
      addressLabel: 'ⴰⵏⵙⴰ ⵏ ⵓⵙⵉⵡⴹ *',
      addressPlaceholder: 'ⴰⵖⵍⴰⴷ + ⵓⵟⵟⵓⵏ, ⵜⴰⵎⴷⵉⵏⵜ',
      nameLabel: 'ⵉⵙⵎ *',
      customerNamePlaceholder: 'ⵉⵙⵎ ⵏⵏⴽ',
      phoneLabel: 'ⵜⵉⵍⵉⴼⵓⵏ',
      customerPhonePlaceholder: '06 ...',
      noteLabel: 'ⵜⴰⵏⵏⴰⵢⵜ',
      customerNotePlaceholder: 'ⵜⴰⵏⵏⴰⵢⵜ (ⵉⵅⵚⵚⴰ ⵓⵔ ⵉⵍⵍⵉ)',
      paymentLabel: 'ⴰⴼⵔⴰ *',
      paymentBunqTitle: 'ⴰⴼⵔⴰ ⵙ bunq.me (iDEAL / ⵜⴰⴽⴰⵕⴹⴰ / Wero)',
      paymentBunqDesc: 'ⴰⴼⵔⴰ ⵙⵔⵉⴷ ⵙ ⵡⴰⵜⵉⴳ ⵉⵜⵜⵓⵙⴽⴰⵔⵏ.',
      paymentCashTitle: 'ⵉⴷⵔⵉⵎⵏ ⴳ ⵓⵙⵏⵓⴱⴳ',
      paymentCashDesc: 'ⴰⴼⵔⴰ ⵙ ⵉⴷⵔⵉⵎⵏ ⵎⵉ ⵜⴰⵎⵥⵜ.',
      errorNameRequired: 'ⴰⵔⴰ ⵉⵙⵎ ⵏⵏⴽ.',
      errorAddressRequired: 'ⴰⵔⴰ ⴰⵏⵙⴰ ⵏ ⵓⵙⵉⵡⴹ.',
      confirmOnlineTitle: 'ⵉⵜⵜⵓⴼⵔⴰ ⴷ ⵉⵜⵜⵓⵙⵓⵜⵔ!',
      confirmCashTitle: 'ⵜⵓⵜⵜⵔⴰ ⵜⵀⵢⵢⴰ ⵉ WhatsApp',
      confirmOnlineSub: 'ⵜⴰⵏⵎⵎⵉⵔⵜ! ⵜⵓⵜⵜⵔⴰ ⵏⵏⴽ ⵜⵜⵓⴼⵔⴰ ⵜⵀⵢⵢⴰ ⵉ WhatsApp.',
      confirmCashSub: 'ⵜⵓⵜⵜⵔⴰ ⵜⵀⵢⵢⴰ ⴳ WhatsApp.',
      checkoutBtnBunq: 'ⴼⵔⵓ ⴷⵖⵉ ⵙ bunq.me',
      checkoutBtnCash: 'ⴰⵣⵏ ⵖⵔ WhatsApp',
      awaitingPaymentTitle: 'ⴼⵔⵓ ⴰⴼⵔⴰ ⵙ bunq.me',
      awaitingPaymentSub: 'ⴰⵙⵖⵡⵏ ⵏ ⵓⴼⵔⴰ ⵢⵓⵔⵥⵎ. ⵎⵉ ⴷ ⵜⵓⵖⴰⵍⵜ, ⵜⵓⵜⵜⵔⴰ ⴰⴷ ⵜⵜⵓⵣⵏ ⵖⵔ WhatsApp.',
      confirmPaidBtn: 'ⴼⵔⵉⵖ — ⴰⵣⵏ ⵜⵓⵜⵜⵔⴰ',
      reopenPayLinkBtn: 'ⴰⵔⵥⵎ ⴰⵙⵖⵡⵏ ⵏ ⵓⴼⵔⴰ',
      paidAndOrderedTitle: 'ⵉⵜⵜⵓⴼⵔⴰ ⴷ ⵉⵜⵜⵓⵙⵓⵜⵔ!',
      paidAndOrderedSub: 'ⵜⴰⵏⵎⵎⵉⵔⵜ! ⵜⵓⵜⵜⵔⴰ ⵏⵏⴽ ⵜⵜⵓⵣⵏ ⵖⵔ WhatsApp.',
      orderIdLabel: 'ⵓⵟⵟⵓⵏ ⵏ ⵜⵓⵜⵜⵔⴰ',
      openWhatsAppAgainBtn: 'ⴰⵔⵥⵎ WhatsApp',
      sendWhatsAppBtn: 'ⴰⵣⵏ ⵖⵔ WhatsApp',
      editOrderBtn: 'ⵙⵏⴼⵍ',
      newOrderBtn: 'ⵜⵓⵜⵜⵔⴰ ⵜⴰⵎⴰⵢⵏⵓⵜ',
      whatsappHint: 'WhatsApp: 06 18 87 55 58',
    },
    location: {
      kicker: 'ⴰⵏⵙⴰ ⴷ ⵜⵓⵜⵜⵔⴰ',
      title: 'ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⴰⴳⵓⵔⴰⵢ · ⵎⴽⵏⴰⵙ',
      desc: 'ⵍⵍⴰⵏ ⵉⵣⵉⵜⵉⵏⵏ ⵏⵏⵖ ⴳ 800m ⴳ ⵉⴷⵔⴰⵔⵏ ⵏ ⴰⴳⵓⵔⴰⵢ ⵉⴼⴼⵓⵙ ⵏ ⵎⴽⵏⴰⵙ.',
      regionTitle: 'ⴰⵎⵢⴰⵡⴰⴹ ⵙⵔⵉⴷ',
      regionDesc: 'ⴰⵣⵏ ⵜⴰⴱⵔⴰⵜ ⵏⵖ ⵙⴽⴰⵏⵉ QR ⵉ ⵜⵓⵜⵜⵔⴰ ⵏⵏⴽ.',
      scanTitle: 'ⵙⴽⴰⵏⵉ ⵉ WhatsApp',
      scanSub: 'ⴰⵎⵢⴰⵡⴰⴹ ⵙⵔⵉⴷ 06 18 87 55 58',
      scanBtn: 'ⴰⵔⵥⵎ WhatsApp (06 18 87 55 58)',
      openMaps: 'ⵥⵕ ⴰⴳⵓⵔⴰⵢ ⴳ Google Maps',
      coords: 'ⴰⴳⵓⵔⴰⵢ · ⵎⴽⵏⴰⵙ, ⵍⵎⵖⵔⵉⴱ (33.6350° N, 5.5820° W)',
      limitedBanner: 'ⵜⴰⵎⵙⴰⵖⵜ ⵉⴷⵔⵓⵙⵏ — ⵓⵔⵜⴰ ⵉⵎⵎⵓⴷⴷⴰ.',
    },
    footer: {
      harvestLabel: 'ⵜⴰⵎⴳⵔⴰ ⴷ ⵓⵏⵙⴰ',
      harvestText: 'ⵉⴷⵔⴰⵔⵏ ⵏ ⴰⴳⵓⵔⴰⵢ, ⵎⴽⵏⴰⵙ · 100% ⴰⴳⴰⵎⴰⵏ',
      contactLabel: 'ⵜⵓⵜⵜⵔⴰ ⴷ ⵓⵎⵢⴰⵡⴰⴹ',
      contactText: 'WhatsApp: 06 18 87 55 58 · wewwesoil.com',
      guaranteeLabel: 'ⴰⴼⴰⵍⴽⴰⵢ',
      guaranteeText: 'ⴰⵣⴰⵜⵉⵎ ⴰⵣⴷⴷⴰⴳ ⵙⴳ ⵢⴰⵜ ⵜⵎⴳⵔⴰ. ⵜⴰⵎⵙⴰⵖⵜ ⵉⴷⵔⵓⵙⵏ.',
      copyright: 'WEWWES Olive Oil · wewwesoil.com. ⴰⴽⴽⵯ ⵉⵣⵔⴼⴰⵏ ⵃⴹⴰⵏ.',
    },
  },
};
