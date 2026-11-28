CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  image TEXT NOT NULL,
  hover_image TEXT,
  gallery TEXT[] NOT NULL DEFAULT '{}',
  short_description TEXT,
  description TEXT[] NOT NULL DEFAULT '{}',
  available_sizes TEXT[] NOT NULL DEFAULT '{S,M,L,XL}',
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO products (
  id,
  slug,
  name,
  price,
  image,
  hover_image,
  gallery,
  short_description,
  description,
  available_sizes,
  featured
)
VALUES
  (
    'fragment-1',
    'fragment-1',
    'T-shirt fragment',
    34.99,
    '/media/products/fragment_1/fragment-1.jpg',
    '/media/products/fragment_1/photo-9.jpg',
    ARRAY[
      '/media/products/fragment_1/fragment-1.jpg',
      '/media/products/fragment_1/photo-9.jpg'
    ]::TEXT[],
    'Pièce sérigraphiée à la main',
    ARRAY[
      'Tissu 100% coton bio, fabrication Portugal et impression par sérigraphie artisanale, faite à la main, en France.',
      'Coupe boxy, 250g/m2, unisexe, références cotes : (insérer image)',
      'Le design de ce t-shirt à été conceptualisé en Guadeloupe, face à l’image de 2 hérons perchés sur des roches, dans un cadre luxuriant, aux frontières de l’eau. Cette image renvoyant à un amour sincère et indestructible.',
      'Malheureusement l’utopie s’est dissipé, le héron est désormais seul. ',
      'Le message est transformé, à l’instar du célèbre tableau “ la création d’Adam” les hérons sont toujours liés mais incapables de se rejoindre.',
      'Le pissenlit au centre de l’œuvre est le symbole de la nostalgie, chaque battement d’aile fait s’envoler les graines, pour évoquer l’effacement des souvenirs. Ce tableau a pour objectif de cristalliser un fragment  de vécus .'
    ]::TEXT[],
    ARRAY['S', 'M', 'L', 'XL']::TEXT[],
    true
  ),
  (
    'fragment-2',
    'fragment-2',
    'T-shirt fragment',
    34.99,
    '/media/products/fragment_2/fragment-2.jpg',
    '/media/products/fragment_2/photo-3.jpg',
    ARRAY[
      '/media/products/fragment_2/fragment-2.jpg',
      '/media/products/fragment_2/photo-3.jpg',
      '/media/products/fragment_2/photo-7.jpg'
    ]::TEXT[],
    'Pièce sérigraphiée à la main',
    ARRAY[
      'T-shirt oversize en coton bio 100 %, grammage 250 g/m². Coupe boxy, col rond, finitions soignées.',
      'Conçu et sérigraphié à la main — impression artisanale pièce par pièce. Fabrication responsable, entre le Portugal et la France.',
      'Le motif Fragment prolonge l’univers Emergence : une composition graphique inspirée de la nature et du déploiement des ailes.',
      'Chaque pièce est unique : de légères variations d’encre font partie du caractère artisanal de la sérigraphie.',
      'Entretien : lavage à 30 °C, sur l’envers. Ne pas tumbler. Repassage doux si besoin.'
    ]::TEXT[],
    ARRAY['S', 'M', 'L', 'XL']::TEXT[],
    true
  )
ON CONFLICT (id) DO NOTHING;
