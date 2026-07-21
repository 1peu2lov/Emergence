import type { Product } from "@/types/product";

const FRAGMENT_DESCRIPTION_FRAGMENT_2 = [
  "T-shirt oversize en coton bio 100 %, grammage 250 g/m². Coupe boxy, col rond, finitions soignées.",
  "Conçu et sérigraphié à la main — impression artisanale pièce par pièce. Fabrication responsable, entre le Portugal et la France.",
  "Le motif Fragment prolonge l’univers Emergence : une composition graphique inspirée de la nature et du déploiement des ailes.",
  "Chaque pièce est unique : de légères variations d’encre font partie du caractère artisanal de la sérigraphie.",
  "Entretien : lavage à 30 °C, sur l’envers. Ne pas tumbler. Repassage doux si besoin.",
];

const FRAGMENT_DESCRIPTION_FRAGMENT_1 = [
  "Tissu 100% coton bio, fabrication Portugal et impression par sérigraphie artisanale, faite à la main, en France.",
  "Coupe boxy, 250g/m2, unisexe, références cotes : (insérer image)",
  "Le design de ce t-shirt à été conceptualisé en Guadeloupe, face à l’image de 2 hérons perchés sur des roches, dans un cadre luxuriant, aux frontières de l’eau. Cette image renvoyant à un amour sincère et indestructible.",
  "Malheureusement l’utopie s’est dissipé, le héron est désormais seul. ",
  "Le message est transformé, à l’instar du célèbre tableau “ la création d’Adam” les hérons sont toujours liés mais incapables de se rejoindre.",
  "Le pissenlit au centre de l’œuvre est le symbole de la nostalgie, chaque battement d’aile fait s’envoler les graines, pour évoquer l’effacement des souvenirs. Ce tableau a pour objectif de cristalliser un fragment  de vécus .",
];

export const products: Product[] = [
  {
    id: "fragment-1",
    slug: "fragment-1",
    name: "T-shirt fragment",
    price: 34.99,
    image: "/media/products/fragment_1/fragment-1.jpg",
    hoverImage: "/media/products/fragment_1/photo-9.jpg",
    gallery: [
      "/media/products/fragment_1/fragment-1.jpg",
      "/media/products/fragment_1/photo-9.jpg",
    ],
    shortDescription: "Pièce sérigraphiée à la main",
    description: FRAGMENT_DESCRIPTION_FRAGMENT_1,
    availableSizes: ["S", "M", "L", "XL"],
  },
  {
    id: "fragment-2",
    slug: "fragment-2",
    name: "T-shirt fragment",
    price: 34.99,
    image: "/media/products/fragment_2/fragment-2.jpg",
    hoverImage: "/media/products/fragment_2/photo-3.jpg",
    gallery: [
      "/media/products/fragment_2/fragment-2.jpg",
      "/media/products/fragment_2/photo-3.jpg",
      "/media/products/fragment_2/photo-7.jpg",
    ],
    shortDescription: "Pièce sérigraphiée à la main",
    description: FRAGMENT_DESCRIPTION_FRAGMENT_2,
    availableSizes: ["S", "M", "L", "XL"],
  },
];

export const featuredProducts = products;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
