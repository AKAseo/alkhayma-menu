/* =====================================================================
   AL KHAYMA · CARTA
   This is the only file you need to edit to change dishes or prices.
   See README.md ("Cómo editar la carta") for step-by-step help.

   A dish looks like this:
     { id: "tajin-pollo", name: "Tajín de pollo", price: 8.5,
       desc: "Con queso y miel",          <- optional, delete if none
       icon: "chicken",                   <- the small gold symbol
       tags: ["main", "chicken", "moroccan", "light"] }

   price: use a dot, not a comma (8.5 = 8,50 €). null = "Consultar".

   ICONS: meat, chicken, fish, seafood, veg, soup, bread, egg, burger,
          cake, icecream, shake, coffee, tea, soda, water

   TAGS (only used by "¿No sabes qué pedir?"):
     course : starter | main | sweet | drink | breakfast (breakfast is never suggested)
     protein: meat | chicken | fish   (leave out if none; two are allowed)
     style  : moroccan | world        (world = familiar, international)
     size   : light | hearty          (only counts for mains)

   GROUPS can have "ticket": a word put before each dish name on the
   waiter's order, e.g. ticket "Batido de" + "Mango" = "Batido de mango".
   ===================================================================== */

window.MENU = {
  phone: "630 969 158",
  reviewUrl: "https://www.canvaqr.com/RGbRGystmF",   // from the QR code in the PDF

  sections: [
    {
      id: "desayunos", title: "Desayunos",
      groups: [{
        items: [
          { id: "desayuno-marroqui", name: "Desayuno marroquí", price: 6, desc: "2 huevos, mortadela, queso, aceitunas y pan", icon: "egg", tags: ["breakfast"] },
          { id: "rghifa", name: "Rghifa con té o café", price: 4, desc: "Con queso, mortadela y huevos", icon: "bread", tags: ["breakfast"] },
          { id: "harcha", name: "Harcha con té o café", price: 3.5, desc: "Con queso y miel", icon: "bread", tags: ["breakfast"] },
          { id: "desayuno-fasi", name: "Desayuno fasi con té", price: 7, desc: "Con khlii y pan", icon: "meat", tags: ["breakfast"] },
          { id: "bissara-desayuno", name: "Bissara con té y pan", price: 6, icon: "soup", tags: ["breakfast"] },
          { id: "harira-desayuno", name: "Harira", price: 4.5, desc: "Con dátiles", icon: "soup", tags: ["breakfast"] },
          { id: "creps", name: "Creps", price: 3, desc: "Con chocolate y nata", icon: "cake", tags: ["sweet", "world"] }
        ]
      }]
    },

    {
      id: "tajines", title: "Tajines y platos marroquíes",
      groups: [
        {
          title: "Tajines", note: "Con verduras o patatas",
          items: [
            { id: "tajin-pollo", name: "Tajín de pollo", price: 8.5, icon: "chicken", tags: ["main", "chicken", "moroccan", "light"] },
            { id: "tajin-marisco", name: "Tajín de marisco", price: 10, icon: "seafood", tags: ["main", "fish", "moroccan", "light"] },
            { id: "tajin-carne", name: "Tajín de carne", price: 10, icon: "meat", tags: ["main", "meat", "moroccan", "hearty"] },
            { id: "tajin-albondigas", name: "Tajín de albóndigas", price: 11, icon: "meat", tags: ["main", "meat", "moroccan", "hearty"] },
            { id: "tajin-cordero", name: "Tajín de cordero", price: 14, icon: "meat", tags: ["main", "meat", "moroccan", "hearty"] }
          ]
        },
        {
          title: "Platos marroquíes",
          items: [
            { id: "zaalouk", name: "Plato de zaalouk", price: 5, icon: "veg", tags: ["starter", "moroccan"] },
            { id: "pisto", name: "Plato de pisto", price: 5, icon: "veg", tags: ["starter", "world"] },
            { id: "edes", name: "Plato de edes", price: 5, icon: "veg", tags: ["starter", "moroccan"] },
            { id: "loubia", name: "Plato de loubia", price: 5, icon: "veg", tags: ["starter", "moroccan"] },
            { id: "maakouda", name: "Plato de maakouda", price: 4, icon: "veg", tags: ["starter", "moroccan"] }
          ]
        }
      ]
    },

    {
      id: "tacos", title: "Tacos y hamburguesa",
      groups: [
        {
          title: "Tacos", note: "Incluye pan, salsa algérienne, queso cheddar y patatas",
          items: [
            { id: "taco-pollo", name: "Taco de pollo", price: 7, icon: "chicken", tags: ["main", "chicken", "world", "hearty"] },
            { id: "taco-carne", name: "Taco de carne", price: 8, icon: "meat", tags: ["main", "meat", "world", "hearty"] },
            { id: "taco-mixto", name: "Taco mixto", price: 8.5, icon: "meat", tags: ["main", "meat", "chicken", "world", "hearty"] },
            { id: "taco-gambas", name: "Taco de gambas", price: 9, icon: "seafood", tags: ["main", "fish", "world", "hearty"] },
            { id: "taco-marisco", name: "Taco de marisco", price: 10, icon: "seafood", tags: ["main", "fish", "world", "hearty"] }
          ]
        },
        {
          title: "Hamburguesa de la casa",
          items: [
            { id: "hamburguesa", name: "Hamburguesa de la casa", price: 7, desc: "Pan, lechuga, tomate, cebolla, carne picada de ternera, queso, huevo, salsa y patatas", icon: "burger", tags: ["main", "meat", "world", "hearty"] }
          ]
        }
      ]
    },

    {
      id: "cuscus", title: "Cuscús y salados",
      groups: [
        {
          title: "Cuscús",
          items: [
            { id: "cuscus-ternera", name: "Cuscús de carne de ternera", price: 11, icon: "meat", tags: ["main", "meat", "moroccan", "hearty"] },
            { id: "cuscus-pollo", name: "Cuscús de pollo", price: 10, icon: "chicken", tags: ["main", "chicken", "moroccan", "hearty"] },
            { id: "cuscus-cordero", name: "Cuscús de cordero", price: 13, icon: "meat", tags: ["main", "meat", "moroccan", "hearty"] },
            { id: "cuscus-verduras", name: "Cuscús de verduras", price: 8, icon: "veg", tags: ["main", "moroccan", "hearty"] }
          ]
        },
        {
          title: "Salados",
          items: [
            { id: "plato-gambas", name: "Plato de gambas", price: 11, desc: "Con ensalada, arroz y patatas fritas", icon: "seafood", tags: ["main", "fish", "world", "hearty"] },
            { id: "brochetas-pollo", name: "Brochetas de pollo", price: 10, desc: "Con ensalada, arroz y patatas fritas", icon: "chicken", tags: ["main", "chicken", "moroccan", "hearty"] },
            { id: "medio-pollo", name: "1/2 pollo asado", price: 9, desc: "Con patatas y arroz", icon: "chicken", tags: ["main", "chicken", "world", "hearty"] },
            { id: "pastela-pollo-g", name: "Pastela de pollo grande", price: 7, icon: "chicken", tags: ["main", "chicken", "moroccan", "light"] },
            { id: "pastela-pollo-p", name: "Pastela de pollo pequeña", price: 3.5, icon: "chicken", tags: ["starter", "chicken", "moroccan"] },
            { id: "pastela-marisco-g", name: "Pastela de marisco grande", price: 8, icon: "seafood", tags: ["main", "fish", "moroccan", "light"] },
            { id: "pastela-marisco-p", name: "Pastela de marisco pequeña", price: 4, icon: "seafood", tags: ["starter", "fish", "moroccan"] },
            { id: "rollo-pollo", name: "Rollo de pollo con verduras", price: 3, icon: "chicken", tags: ["starter", "chicken", "moroccan"] },
            { id: "rollo-carne", name: "Rollo de carne picada", price: 3, icon: "meat", tags: ["starter", "meat", "moroccan"] },
            { id: "brewat-pollo", name: "Brewat de pollo", price: 2, icon: "chicken", tags: ["starter", "chicken", "moroccan"] },
            { id: "brewat-marisco", name: "Brewat de marisco", price: 2, icon: "seafood", tags: ["starter", "fish", "moroccan"] }
          ]
        }
      ]
    },

    {
      id: "pescado", title: "Pescado y sopas",
      groups: [
        {
          title: "Pescado",
          items: [
            { id: "fritura", name: "Fritura", price: 16, icon: "fish", tags: ["main", "fish", "world", "hearty"] },
            { id: "merluza", name: "Filetes de merluza", price: 9, desc: "Con ensalada", icon: "fish", tags: ["main", "fish", "world", "light"] },
            { id: "lubina-dorada", name: "Lubina o dorada", price: 12, icon: "fish", tags: ["main", "fish", "world", "light"] },
            { id: "salmon", name: "Salmón", price: 9, icon: "fish", tags: ["main", "fish", "world", "light"] }
          ]
        },
        {
          title: "Sopas",
          items: [
            { id: "harira", name: "Harira", price: 4.5, icon: "soup", tags: ["starter", "moroccan"] },
            { id: "bissara", name: "Bissara", price: 4, icon: "soup", tags: ["starter", "moroccan"] },
            { id: "sopa-marisco", name: "Sopa de marisco", price: 7, icon: "seafood", tags: ["starter", "fish", "world"] }
          ]
        }
      ]
    },

    {
      id: "bebidas", title: "Bebidas",
      groups: [
        {
          title: "Refrescos",
          items: [
            { id: "cocacola", name: "Coca-Cola", price: 3, icon: "soda", tags: ["drink"] },
            { id: "cocacola-light", name: "Coca-Cola Light", price: 3, icon: "soda", tags: ["drink"] },
            { id: "aquarius", name: "Aquarius (limón o naranja)", price: 3, icon: "soda", tags: ["drink"] },
            { id: "hawai", name: "Hawai", price: 2, icon: "soda", tags: ["drink"] },
            { id: "poms", name: "Poms", price: 2, icon: "soda", tags: ["drink"] },
            { id: "agua", name: "Agua", price: 1, icon: "water", tags: ["drink"] },
            { id: "fanta", name: "Fanta (limón o naranja)", price: 3, icon: "soda", tags: ["drink"] },
            { id: "zumo-naranja", name: "Zumo de naranja natural", price: 4, icon: "shake", tags: ["drink"] },
            { id: "fuze-tea", name: "Fuze Tea", price: 3, icon: "soda", tags: ["drink"] }
          ]
        },
        {
          title: "Cafés",
          items: [
            { id: "cafe-solo", name: "Café solo", price: 1.7, icon: "coffee", tags: ["drink"] },
            { id: "cafe-leche", name: "Café con leche", price: 1.8, icon: "coffee", tags: ["drink"] },
            { id: "capuchino", name: "Capuchino", price: 2, icon: "coffee", tags: ["drink"] },
            { id: "cafe-bombon", name: "Café bombón", price: 2, icon: "coffee", tags: ["drink"] },
            { id: "cafe-americano", name: "Café americano", price: 1.8, icon: "coffee", tags: ["drink"] }
          ]
        },
        {
          title: "Té marroquí", ticket: "Té marroquí",
          items: [
            /* "te-pequeno" is the tea the helper always suggests. Keep this id. */
            { id: "te-pequeno", name: "Pequeño", price: 2, icon: "tea", tags: ["drink"] },
            { id: "te-mediano", name: "Mediano", price: 3.5, icon: "tea", tags: ["drink"] },
            { id: "te-grande", name: "Grande", price: 6, icon: "tea", tags: ["drink"] }
          ]
        }
      ]
    },

    {
      id: "dulces", title: "Batidos, helados y postres",
      groups: [
        {
          title: "Batidos", ticket: "Batido de",
          items: [
            { id: "batido-mango", name: "Mango", price: 5, icon: "shake", tags: ["drink"] },
            { id: "batido-mora", name: "Mora", price: 5, icon: "shake", tags: ["drink"] },
            { id: "batido-aguacate", name: "Aguacate", price: 5, icon: "shake", tags: ["drink"] },
            { id: "batido-hawai", name: "Hawai", price: 5, icon: "shake", tags: ["drink"] },
            { id: "batido-coco", name: "Coco", price: 5, icon: "shake", tags: ["drink"] },
            { id: "batido-guanabana", name: "Guanábana", price: 5, icon: "shake", tags: ["drink"] },
            { id: "batido-maracuya", name: "Maracuyá", price: 5, icon: "shake", tags: ["drink"] },
            { id: "batido-arandano", name: "Arándano", price: 5, icon: "shake", tags: ["drink"] }
          ]
        },
        {
          title: "Helados", ticket: "Helado de",
          items: [
            { id: "helado-fresa", name: "Fresa", price: 5, icon: "icecream", tags: ["sweet", "world"] },
            { id: "helado-nata", name: "Nata", price: 5, icon: "icecream", tags: ["sweet", "world"] },
            { id: "helado-coco", name: "Coco", price: 5, icon: "icecream", tags: ["sweet", "world"] },
            { id: "helado-mango", name: "Mango", price: 5, icon: "icecream", tags: ["sweet", "world"] },
            { id: "helado-chocolate", name: "Chocolate", price: 5, icon: "icecream", tags: ["sweet", "world"] },
            { id: "helado-vainilla", name: "Vainilla", price: 5, icon: "icecream", tags: ["sweet", "world"] }
          ]
        },
        {
          title: "Postres",
          items: [
            { id: "tarta-queso", name: "Tarta de queso", price: 4, icon: "cake", tags: ["sweet", "world"] },
            { id: "tarta-zanahoria", name: "Tarta de zanahoria", price: 3.5, icon: "cake", tags: ["sweet", "world"] },
            { id: "tarta-chocolate", name: "Tarta de chocolate", price: 3.5, icon: "cake", tags: ["sweet", "world"] }
          ]
        }
      ]
    }
  ]
};
