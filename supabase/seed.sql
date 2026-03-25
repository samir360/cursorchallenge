INSERT INTO categories (name, slug, icon, color) VALUES
  ('Restaurants', 'restaurants', '🍽️', '#f97316'),
  ('Bars & Pubs', 'bars', '🍺', '#8b5cf6'),
  ('Nightlife', 'nightlife', '🎉', '#ec4899'),
  ('Coffee Shops', 'coffee', '☕', '#92400e'),
  ('Parks & Nature', 'parks', '🌳', '#10b981'),
  ('Museums & Culture', 'museums', '🏛️', '#3b82f6'),
  ('Shopping', 'shopping', '🛍️', '#f43f5e'),
  ('Viewpoints', 'viewpoints', '🏔️', '#0ea5e9');

INSERT INTO safety_zones (name, level, coordinates, description) VALUES
  ('El Poblado', 'safe',
   '[{"lat":6.196,"lng":-75.578},{"lat":6.196,"lng":-75.558},{"lat":6.212,"lng":-75.558},{"lat":6.212,"lng":-75.578}]',
   'Most popular area for tourists. High-end restaurants, bars, malls, and hotels. Well-patrolled and generally very safe day and night.'),

  ('Laureles - Estadio', 'safe',
   '[{"lat":6.244,"lng":-75.598},{"lat":6.244,"lng":-75.576},{"lat":6.258,"lng":-75.576},{"lat":6.258,"lng":-75.598}]',
   'Trendy neighborhood with great local restaurants, craft breweries, and a more authentic Medellín vibe. Safe for walking.'),

  ('Envigado', 'safe',
   '[{"lat":6.160,"lng":-75.600},{"lat":6.160,"lng":-75.575},{"lat":6.180,"lng":-75.575},{"lat":6.180,"lng":-75.600}]',
   'Quiet residential municipality south of El Poblado. Great local food, parks, and a peaceful atmosphere.'),

  ('Sabaneta', 'safe',
   '[{"lat":6.140,"lng":-75.625},{"lat":6.140,"lng":-75.608},{"lat":6.158,"lng":-75.608},{"lat":6.158,"lng":-75.625}]',
   'Small town feel with excellent nightlife and dining. Popular with locals and expats. Very safe.'),

  ('Belén', 'safe',
   '[{"lat":6.228,"lng":-75.610},{"lat":6.228,"lng":-75.590},{"lat":6.242,"lng":-75.590},{"lat":6.242,"lng":-75.610}]',
   'Traditional residential neighborhood. Peaceful streets, local markets, and authentic paisa culture.'),

  ('Centro - La Candelaria', 'moderate',
   '[{"lat":6.240,"lng":-75.575},{"lat":6.240,"lng":-75.560},{"lat":6.255,"lng":-75.560},{"lat":6.255,"lng":-75.575}]',
   'Historic downtown. Amazing architecture and culture, but watch your belongings. Busy during the day, avoid at night.'),

  ('Buenos Aires', 'moderate',
   '[{"lat":6.225,"lng":-75.555},{"lat":6.225,"lng":-75.540},{"lat":6.240,"lng":-75.540},{"lat":6.240,"lng":-75.555}]',
   'Residential area east of downtown. Some tourist attractions but less patrolled. Use normal caution.'),

  ('Castilla', 'moderate',
   '[{"lat":6.270,"lng":-75.585},{"lat":6.270,"lng":-75.568},{"lat":6.285,"lng":-75.568},{"lat":6.285,"lng":-75.585}]',
   'Working-class neighborhood in the north. Locals are friendly but not a typical tourist area. Go with a local guide.'),

  ('Aranjuez', 'moderate',
   '[{"lat":6.268,"lng":-75.555},{"lat":6.268,"lng":-75.543},{"lat":6.280,"lng":-75.543},{"lat":6.280,"lng":-75.555}]',
   'Traditional neighborhood with the beautiful Cemetery Museum. Visit during the day with awareness of surroundings.'),

  ('Manrique', 'dangerous',
   '[{"lat":6.262,"lng":-75.542},{"lat":6.262,"lng":-75.528},{"lat":6.278,"lng":-75.528},{"lat":6.278,"lng":-75.542}]',
   'Not recommended for tourists. High crime rates. Avoid this area entirely, especially after dark.'),

  ('Popular (Comuna 1)', 'dangerous',
   '[{"lat":6.280,"lng":-75.548},{"lat":6.280,"lng":-75.534},{"lat":6.298,"lng":-75.534},{"lat":6.298,"lng":-75.548}]',
   'One of the most underserved areas. Tourists should not venture here without organized guided tours.'),

  ('Santa Cruz', 'dangerous',
   '[{"lat":6.275,"lng":-75.558},{"lat":6.275,"lng":-75.546},{"lat":6.290,"lng":-75.546},{"lat":6.290,"lng":-75.558}]',
   'High risk area in northeastern Medellín. Not safe for tourists. Avoid completely.'),

  ('Robledo (upper)', 'dangerous',
   '[{"lat":6.270,"lng":-75.610},{"lat":6.270,"lng":-75.595},{"lat":6.285,"lng":-75.595},{"lat":6.285,"lng":-75.610}]',
   'Upper hillside areas have safety concerns. The lower commercial area near the university is safer.');

INSERT INTO places (name, description, address, latitude, longitude, category_id, avg_rating, reviews_count) VALUES
  ('Pergamino Café', 'Award-winning specialty coffee roaster. A must-visit for coffee lovers in Medellín.', 'Cra. 37 #8A-37, El Poblado', 6.2095, -75.5690, 4, 4.7, 0),
  ('Mondongo''s', 'Famous for traditional Colombian soups and bandeja paisa. A local institution.', 'Cra. 43E #9 Sur-57, El Poblado', 6.2042, -75.5646, 1, 4.5, 0),
  ('Parque Lleras', 'The epicenter of Medellín nightlife. Surrounded by bars, clubs and restaurants.', 'Cra. 39A, El Poblado', 6.2089, -75.5668, 3, 4.2, 0),
  ('Carmen Restaurant', 'Upscale Colombian-fusion cuisine by chef Rob Sobkowicz. Unique tasting menus.', 'Cra. 36 #10A-27, El Poblado', 6.2103, -75.5707, 1, 4.8, 0),
  ('Museo de Antioquia', 'Home to an extensive collection of Fernando Botero sculptures and paintings.', 'Cra. 52 #52-43, Centro', 6.2518, -75.5687, 6, 4.6, 0),
  ('Plaza Botero', 'Open-air plaza featuring 23 bronze sculptures by Fernando Botero. Iconic photo spot.', 'Cra. 52 #52-43, Centro', 6.2524, -75.5690, 6, 4.4, 0),
  ('Jardín Botánico', 'Beautiful botanical garden with the famous wooden Orquideorama structure. Free entry.', 'Cl. 73 #51D-14, Carabobo Norte', 6.2710, -75.5636, 5, 4.7, 0),
  ('Parque Arví', 'Massive nature reserve accessible by cable car. Hiking trails, fresh air, and local markets.', 'Corregimiento Santa Elena', 6.2830, -75.4930, 5, 4.5, 0),
  ('El Social Rooftop', 'Trendy rooftop bar in El Poblado with panoramic city views and craft cocktails.', 'Cra. 35 #7-57, El Poblado', 6.2101, -75.5712, 2, 4.3, 0),
  ('Mercado del Río', 'Gourmet food hall with 30+ food stalls. Perfect for trying different cuisines in one place.', 'Cra. 48 #20-57, Astorga', 6.2320, -75.5762, 1, 4.4, 0),
  ('Santa Fe Mall', 'Largest shopping mall in Medellín with international brands, cinema, and food court.', 'Cra. 43A #7 Sur-170, El Poblado', 6.2002, -75.5739, 7, 4.1, 0),
  ('Cerro Nutibara', 'Hill with Pueblito Paisa replica village on top. Great views of the city skyline.', 'Cra. 55, Nutibara', 6.2362, -75.5775, 8, 4.3, 0),
  ('La Octava Rooftop', 'Popular bar in Laureles with live music, good cocktails, and a laid-back vibe.', 'Cra. 73 #44-56, Laureles', 6.2480, -75.5892, 2, 4.2, 0),
  ('Hacienda Bar', 'Iconic Laureles nightlife spot. Great for salsa dancing and meeting locals.', 'Cl. 33 #76-16, Laureles', 6.2470, -75.5936, 3, 4.1, 0),
  ('Vía Provenza', 'Hip street in El Poblado lined with restaurants, bars, and boutique shops.', 'Cra. 35 #8A, El Poblado', 6.2098, -75.5706, 7, 4.5, 0),
  ('Museo de Arte Moderno', 'Contemporary art museum with rotating exhibitions and a great café.', 'Cra. 44 #19A-100, Ciudad del Río', 6.2295, -75.5695, 6, 4.4, 0),
  ('Comuna 13 Graffiti Tour', 'World-famous street art on the hillside. Take a guided walking tour with a local.', 'Cl. 10, San Javier', 6.2466, -75.6116, 6, 4.8, 0),
  ('Dulce Jesús Mío', 'Quirky themed bar in Sabaneta with religious-kitsch décor and strong aguardiente drinks.', 'Cl. 77 Sur #43A-116, Sabaneta', 6.1512, -75.6155, 2, 4.0, 0),
  ('Café Velvet', 'Minimalist specialty coffee shop. One of the pioneers of third-wave coffee in Medellín.', 'Cra. 36 #8A-16, El Poblado', 6.2100, -75.5702, 4, 4.6, 0),
  ('Parque El Poblado', 'Charming small park with century-old trees. A peaceful escape in the heart of El Poblado.', 'Cra. 43A #10A, El Poblado', 6.2098, -75.5649, 5, 4.2, 0);
