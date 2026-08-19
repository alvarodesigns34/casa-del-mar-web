(function () {
  const dish = (d) =>
    '<li><span>' + d.name + (d.gf ? '<span class="gf">GF</span>' : '') + (d.extra ? '<span class="extra">' + d.extra + '</span>' : '') + '</span><span class="note">' + d.note + '</span></li>';
  const block = (title, items) =>
    '<div class="block"><h3>' + title + '</h3><p class="muted">On the Rapido set. Some plates carry a small extra.</p><ul class="cols">' + items.map(dish).join('') + '</ul></div>';
  const veg = [
    { name: 'Aceitunas de la casa', note: 'Marinated olives with lemons and herbs', gf: 1 },
    { name: 'Pan de ajo y queso', note: 'Garlic bread with cheese' },
    { name: 'Halloumi fries', note: 'Little gem, garlic croutons, sweet chilli, garlic dressing', extra: '\u00a31 extra', gf: 1 },
    { name: 'Pittas with dips', note: 'Hummus, tzatziki and salsa' },
    { name: 'Nachos', note: 'Cheese, jalape\u00f1os, salsa and sour cream', gf: 1 },
    { name: 'Judias y garbanzos', note: 'Chickpeas and vegetables in a spicy tomato sauce', gf: 1 },
    { name: 'Patatas bravas', note: 'Potatoes with spicy tomato sauce and garlic dressing', gf: 1 },
    { name: 'Patatas fritas', note: 'Homemade chips', gf: 1 },
    { name: 'Champi\u00f1ones al ajillo', note: 'Mushrooms saut\u00e9ed in garlic butter and white wine', gf: 1 },
    { name: 'Crispy onion rings', note: 'Homemade, served with garlic mayonnaise' },
    { name: 'Tortilla Espa\u00f1ola', note: 'Spanish omelette \u2014 ask for today\u2019s flavour', gf: 1 },
    { name: 'Ratatouille con queso de cabra', note: 'Ratatouille topped with baked goat\u2019s cheese', gf: 1 },
    { name: 'Pieles de patatas fritas', note: 'Deep-fried potato skins with spicy mayonnaise' },
    { name: 'Ensalada mixta', note: 'Mixed salad in house dressing', gf: 1 },
    { name: 'Ensalada Griega', note: 'Tomato, cucumber, peppers, red onion, olives, feta, salsa verde', gf: 1 },
    { name: 'Tacos de halloumi', note: 'Soft tortillas, pink onions, lettuce, spicy mayonnaise', extra: '\u00a31 extra' },
    { name: 'Brie frito', note: 'Deep-fried brie with red onion marmalade', extra: '\u00a31 extra' }
  ];
  const sea = [
    { name: 'Mejillones con tomate', note: 'Fresh steamed mussels in a spicy tomato sauce', extra: '\u00a31 extra', gf: 1 },
    { name: 'Mejillones', note: 'Fresh steamed mussels in white wine, garlic and cream', extra: '\u00a31 extra' },
    { name: 'Salm\u00f3n cajun', note: 'Cajun salmon, slow-cooked onions and balsamic dressing', gf: 1 },
    { name: 'Calamares a la romana', note: 'Squid in batter with garlic mayonnaise' },
    { name: 'Gambas pil pil', note: 'King prawns in garlic and chilli oil', extra: '\u00a32 extra', gf: 1 },
    { name: 'Gambas Argelinas', note: 'King prawns in a spicy tomato sauce with rice', extra: '\u00a32 extra' },
    { name: 'Gambas gabardina', note: 'King prawns in crispy batter with tomato salsa', extra: '\u00a32 extra' },
    { name: 'Sardinas a la plancha', note: 'Pan-fried sardines', gf: 1 },
    { name: 'Salm\u00f3n con puerros', note: 'Salmon in a creamy leek sauce', extra: '\u00a31 extra', gf: 1 },
    { name: 'Paella de mariscos', note: 'Spanish rice with seafood and vegetables', extra: '\u00a31 extra', gf: 1 },
    { name: 'Pescado empanado', note: 'White fish in breadcrumbs with garlic mayonnaise' },
    { name: 'Tacos de pescado', note: 'Soft tortillas, breaded fish, pink onions, lettuce, spicy mayo', extra: '\u00a31 extra' },
    { name: 'Lubina mediterr\u00e1nea', note: 'Pan-fried seabass with sweet peppers, capers and olives', extra: '\u00a32 extra' }
  ];
  const meat = [
    { name: 'Chorizo vino tinto', note: 'Spicy sausage pan-fried in red wine', extra: '\u00a31 extra', gf: 1 },
    { name: 'Morcilla y chorizo', note: 'Black pudding, chorizo, pickled fennel and cider reduction', extra: '\u00a31 extra' },
    { name: 'Alb\u00f3ndigas', note: 'Homemade meatballs in a spicy tomato sauce' },
    { name: 'Pichanha con chimichurri', note: 'Rump cap steak with chimichurri and crispy onions', extra: '\u00a32 extra' },
    { name: 'Merguez sausages', note: 'Spicy lamb sausages in tomato sauce', extra: '\u00a31 extra' },
    { name: 'Paella de carne', note: 'Rice with chicken, chorizo and peppers', extra: '\u00a31 extra', gf: 1 },
    { name: 'Cordero en salsa', note: 'Slow-cooked minted lamb', extra: '\u00a32 extra' },
    { name: 'Chilli con carne', note: 'Spicy beef chilli with tortilla chips', gf: 1 },
    { name: 'Estofado de ternera y pimientos', note: 'Slow-cooked beef in tomato sauce with peppers and rice', extra: '\u00a31 extra' },
    { name: 'Tabla de queso y carnes fr\u00edas', note: 'Cold meats, cheese, olives and bread', extra: '\u00a33 extra' },
    { name: 'Papas fritas cargadas', note: 'Loaded fries \u2014 cheese, jalape\u00f1os, sour cream, crispy chorizo', gf: 1 },
    { name: 'Chorizo croquettes', note: 'Iberian chorizo with garlic mayonnaise', extra: '\u00a31 extra' }
  ];
  const chicken = [
    { name: 'Pollo al ajillo', note: 'Chicken breast in garlic butter and wine', gf: 1 },
    { name: 'Tortilla wrap pizza', note: 'Spicy chicken with red onion, olives, rocket, salsa verde' },
    { name: 'Pollo con champi\u00f1ones', note: 'Chicken breast with mushrooms in a creamy sauce', gf: 1 },
    { name: 'Pollo con chorizo', note: 'Chicken in tomato sauce with peppers and chorizo', gf: 1 },
    { name: 'Tacos de pollo', note: 'Soft tortillas, chicken, pink onions, lettuce, spicy mayonnaise', extra: '\u00a31 extra' },
    { name: 'Goujons de pollo', note: 'Chicken goujons with garlic mayonnaise' },
    { name: 'Alitas de pollo', note: 'Marinated chicken wings with barbecue sauce', gf: 1 },
    { name: 'Pinchos de pollo', note: 'Spicy chicken skewers with mint yoghurt', gf: 1 },
    { name: 'Chicken gyros', note: 'Marinated chicken, cucumber, tomato, red onion, tzatziki, fries on flatbread', extra: '\u00a31 extra' }
  ];
  const large = [
    'Pollo con champi\u00f1ones \u2014 chicken with mushrooms in a creamy sauce',
    'Pollo con chorizo \u2014 chicken in tomato sauce with chorizo and peppers',
    'Salm\u00f3n con puerros \u2014 salmon in a creamy leek sauce',
    'Salm\u00f3n con tomate y albahaca \u2014 salmon in tomato and basil',
    'Salm\u00f3n al ajillo \u2014 salmon fillet in garlic butter and white wine',
    'Solomillo \u2014 sirloin steak with mushrooms and onion rings',
    'Solomillo Mexicano \u2014 sirloin with a spicy tomato sauce',
    'Solomillo con pimienta \u2014 sirloin with peppercorn sauce'
  ];
  const vTapas = [
    { name: 'Papas fritas', note: 'Crispy skin-on fries', price: '\u00a33.95', gf: 1 },
    { name: 'Aceitunas de la casa', note: 'Marinated olives with lemons and herbs', price: '\u00a33.45', gf: 1 },
    { name: 'Pan de tomate', note: 'Grilled bread with tomato', price: '\u00a33.65' },
    { name: 'Penne arrabiata', note: 'Tomato sauce, crushed chillies, garlic and olives', price: '\u00a33.95' },
    { name: 'Pittas with dips', note: 'Pitta breads with hummus', price: '\u00a34.65' },
    { name: 'Nachos', note: 'Jalape\u00f1os, salsa and pink onions', price: '\u00a34.65', gf: 1 },
    { name: 'Judias y garbanzos', note: 'Chickpeas and vegetables in a spicy tomato sauce', price: '\u00a34.55', gf: 1 },
    { name: 'Patatas bravas', note: 'Potatoes with spicy tomato sauce and vegan garlic mayonnaise', price: '\u00a34.45', gf: 1 },
    { name: 'Patatas fritas', note: 'Homemade chips', price: '\u00a33.95', gf: 1 },
    { name: 'Champi\u00f1ones al ajillo', note: 'Mushrooms saut\u00e9ed in garlic and white wine', price: '\u00a34.65', gf: 1 },
    { name: 'Crispy onion rings', note: 'Homemade, with vegan garlic mayonnaise', price: '\u00a33.95' },
    { name: 'Ratatouille', note: 'Vegetables baked in tomato sauce', price: '\u00a34.85', gf: 1 },
    { name: 'Pieles de patatas fritas', note: 'Deep-fried potato skins with vegan garlic mayonnaise', price: '\u00a34.45' },
    { name: 'Ensalada mixta', note: 'Mixed salad in salsa verde or vinaigrette', price: '\u00a33.85', gf: 1 },
    { name: 'Tacos de vegetal', note: 'Soft tortillas, grilled peppers, mushrooms, courgette, pink onion', price: '\u00a34.95' }
  ];
  const mount = document.getElementById('menu-mount');
  if (!mount) return;
  mount.innerHTML =
    block('Vegetarian', veg) +
    block('Seafood', sea) +
    block('Meat', meat) +
    block('Chicken', chicken) +
    '<div class="block"><h3>Large plates</h3><p class="muted">Served with potatoes and vegetables, or homemade chips and salad.</p><ul class="large" style="list-style:none;padding:0;margin:1.25rem 0 0">' +
    large.map(function (p) { return '<li>' + p + '</li>'; }).join('') +
    '</ul></div>' +
    '<div class="vegan"><h3>Vegan</h3><p class="muted">Deep-fried vegan dishes are cooked in designated fryers. Dishes marked GF can be prepared gluten-free on request \u2014 tell the team when you order.</p><ul>' +
    vTapas.map(function (d) {
      return '<li><span>' + d.name + (d.gf ? '<span class="gf">GF</span>' : '') + '<span class="note">' + d.note + '</span></span><span class="price">' + d.price + '</span></li>';
    }).join('') +
    '</ul><div class="mains"><div><p style="margin:0;font-weight:500">Vegetarian fajita <span class="price" style="float:right">\u00a310.95</span></p><p class="muted" style="margin:.35rem 0 0">Peppers, onion, mushroom, carrot and courgette on a hot skillet, with tortillas, salsa and vegan garlic mayonnaise.</p></div><div><p style="margin:0;font-weight:500">Tomato pasta <span class="price" style="float:right">\u00a38.75</span></p><p class="muted" style="margin:.35rem 0 0">Penne in tomato sauce with peppers, onion, carrot, courgette, mushroom and aubergine.</p></div></div><ul style="border-top:1px solid var(--line);padding-top:1rem"><li><span>Vegan vanilla ice cream<span class="note">With fresh strawberries and chocolate sauce</span></span><span class="price">\u00a34.45</span></li><li><span>Chocolate salted caramelised biscuit cheesecake<span class="note">With vegan vanilla ice cream</span></span><span class="price">\u00a34.85</span></li></ul></div>';
})();
