export const RESTAURANT = {
  name: "Osteria del Lago",
  tagline: "Handcrafted Italian cuisine rooted in tradition.",
  address: "123 Milano Avenue, Naperville, IL 60540",
  phone: "(630) 555-0192",
  email: "info@osteriadellago.com",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  hours: [
    { days: "Monday – Thursday", hours: "5:00 PM – 10:00 PM" },
    { days: "Friday – Saturday", hours: "5:00 PM – 11:00 PM" },
    { days: "Sunday", hours: "4:00 PM – 9:00 PM" },
  ],
};

export const MENU = {
  Antipasti: [
    { name: "Burrata Pugliese", desc: "Fresh burrata, heirloom tomatoes, basil oil, sea salt", price: "$18" },
    { name: "Carpaccio di Manzo", desc: "Thinly sliced beef tenderloin, arugula, shaved Parmigiano, truffle oil", price: "$22" },
    { name: "Polpo alla Griglia", desc: "Grilled octopus, cannellini beans, Calabrian chili, lemon", price: "$24" },
    { name: "Crostini Misti", desc: "Assorted crostini with chicken liver pâté, ricotta & honey, and 'nduja", price: "$16" },
    { name: "Insalata di Farro", desc: "Farro, roasted beets, gorgonzola, candied walnuts, balsamic", price: "$17" },
  ],
  Pasta: [
    { name: "Tagliatelle al Ragù", desc: "Hand-cut tagliatelle, slow-braised Bolognese, aged Parmigiano", price: "$28" },
    { name: "Cacio e Pepe", desc: "Tonnarelli, Pecorino Romano, Parmigiano, freshly cracked black pepper", price: "$24" },
    { name: "Tonnarelli ai Frutti di Mare", desc: "Tonnarelli, clams, mussels, shrimp, cherry tomatoes, white wine", price: "$34" },
    { name: "Rigatoni all'Amatriciana", desc: "Guanciale, San Marzano tomato, Pecorino Romano, chili flake", price: "$26" },
    { name: "Pappardelle al Tartufo", desc: "Pappardelle, black truffle, fontina, porcini cream", price: "$42" },
    { name: "Lasagna della Nonna", desc: "Layered egg pasta, Bolognese, béchamel, Parmigiano, baked in wood oven", price: "$29" },
  ],
  Secondi: [
    { name: "Branzino al Forno", desc: "Whole roasted Mediterranean sea bass, capers, olives, lemon, herbs", price: "$46" },
    { name: "Costoletta di Vitello", desc: "Pan-roasted veal chop, sage butter, roasted fingerling potatoes", price: "$58" },
    { name: "Filetto di Manzo", desc: "8oz beef tenderloin, barolo reduction, seasonal vegetables", price: "$65" },
    { name: "Pollo alla Milanese", desc: "Crispy breaded chicken breast, arugula, cherry tomatoes, lemon", price: "$38" },
    { name: "Agnello Scottadito", desc: "Grilled lamb chops, salsa verde, white bean purée, rosemary", price: "$52" },
  ],
  Dolci: [
    { name: "Tiramisù della Casa", desc: "Classic house tiramisù, espresso-soaked ladyfingers, mascarpone, cocoa", price: "$14" },
    { name: "Panna Cotta", desc: "Vanilla bean panna cotta, seasonal berry compote", price: "$12" },
    { name: "Cannoli Siciliani", desc: "House-made shells, sweet ricotta, pistachios, candied orange peel", price: "$13" },
    { name: "Torta al Cioccolato", desc: "Warm flourless chocolate torte, salted caramel gelato, hazelnuts", price: "$15" },
    { name: "Gelato Artigianale", desc: "Three scoops of seasonal artisan gelato — ask your server for today's flavors", price: "$10" },
  ],
  Vini: [
    { name: "Barolo DOCG 2019", desc: "Piedmont · Nebbiolo · Bold, earthy, with notes of cherry and leather", price: "$85" },
    { name: "Brunello di Montalcino", desc: "Tuscany · Sangiovese · Rich and complex, aged 5 years", price: "$120" },
    { name: "Pinot Grigio Friuli", desc: "Friuli-Venezia Giulia · Crisp, mineral, stone fruit finish", price: "$58" },
    { name: "Chianti Classico Riserva", desc: "Tuscany · Sangiovese · Red cherry, tobacco, aged in oak", price: "$72" },
    { name: "Prosecco di Valdobbiadene", desc: "Veneto · Glera · Fine bubbles, apple, pear, light floral", price: "$48" },
  ],
};

export const REVIEWS = [
  {
    text: "The cacio e pepe transported me straight to Rome. Impeccable service, warm ambiance — we'll be back every anniversary.",
    name: "Sofia M.",
    location: "Oak Park, IL",
  },
  {
    text: "Osteria del Lago is hands down the finest Italian in the suburbs. The branzino was perfectly cooked, and the wine list is outstanding.",
    name: "James R.",
    location: "Naperville, IL",
  },
  {
    text: "From the burrata to the tiramisù, every single bite was flawless. This place has soul.",
    name: "Maria C.",
    location: "Elmhurst, IL",
  },
  {
    text: "A gem hidden in plain sight. The pappardelle al tartufo was life-changing. Book early — it fills up fast.",
    name: "David K.",
    location: "Hinsdale, IL",
  },
  {
    text: "The private dining experience for our anniversary was beyond our expectations. Chef's tasting menu was extraordinary.",
    name: "Rachel & Tom B.",
    location: "Wheaton, IL",
  },
];

export const GALLERY_IMAGES = [
  { id: "1414235077428-338989a2e8c0", alt: "Italian cuisine table spread" },
  { id: "1565299624946-b28f40a0ae38", alt: "Wood-fired pizza" },
  { id: "1551183053-bf91798d54f0", alt: "Fresh pasta close-up" },
  { id: "1481931098730-318b6f776db0", alt: "Italian food overhead" },
  { id: "1498579150354-b85bc3f1c932", alt: "Tiramisu dessert" },
  { id: "1559314809-b81a5df374e4", alt: "Wine glasses" },
  { id: "1544025162-d76694d6b064", alt: "Bruschetta appetizer" },
  { id: "1555396273-367ea4eb4db5", alt: "Restaurant interior ambiance" },
  { id: "1506617564039-2f3b650b7010", alt: "Fresh market produce" },
];
