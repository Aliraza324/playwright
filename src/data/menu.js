// Transcribed from the café's own PDF menu ("Prices correct as of May 2026").
// Codes: v, vg, gf, df = is; vo, vgo, gfo, dfo = option available, ask when ordering.
const i = (name, price, diet = '', desc = '') => ({ name, price, diet: diet ? diet.split('/') : [], desc })

export const MENU = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    note: 'All day, until 2:30pm (3pm on Saturdays)',
    groups: [
      {
        title: 'All day breakfast',
        items: [
          i('The Jumbo', '£13.50', 'gfo/dfo', '2 sausages, 3 rashers of bacon, 2 hash browns, 2 fried, poached or scrambled eggs, black pudding, tomato, mushrooms, beans & toast'),
          i('The Traditional', '£8.75', 'gfo/dfo', '1 sausage, 2 rashers of bacon, hash brown, fried, poached or scrambled egg, tomato, mushrooms, beans & toast'),
          i('The Mini', '£5.75', 'gfo/dfo', '1 sausage, 1 rasher of bacon, egg, beans & toast'),
          i('The Veggie Jumbo', '£13.50', 'v/gfo/dfo', '2 veggie sausages, 2 hash browns, 2 fried, poached or scrambled eggs, halloumi, smashed avocado, tomato, mushrooms, beans & toast'),
          i('The Veggie', '£8.75', 'v/gfo/dfo', '2 veggie sausages, hash brown, fried, poached or scrambled egg, tomato, mushrooms, beans & toast'),
          i('The Vegan', '£9', 'vg/gfo', '2 veggie sausages, hash brown, smashed avocado, tomato, mushrooms, beans & toast'),
          i('Eggs Benedict', '£8.50', 'gfo', 'Toasted muffin with bacon, poached eggs & hollandaise'),
          i('Eggs Avocado', '£9.50', 'v/gfo', 'Toasted muffin with smashed avocado, poached eggs, hollandaise & chilli flakes'),
          i('Eggs Florentine', '£8', 'v/gfo', 'Toasted muffin with sautéed spinach, poached eggs & hollandaise'),
          i('Breakfast Burger', '£10', 'gfo/dfo', 'Quarter pounder beef burger in a brioche bun with bacon, sausage, hash browns & a fried egg. Add cheese £1.50, make it a meal with fries & beans £3'),
          i('Breakfast Wrap', '£6', 'vgo/dfo', 'Warm tortilla with any 4 of: sausage, bacon, hash brown, black pudding, fried or scrambled egg, beans, veggie sausage, cheese, spinach'),
          i('Big Breakfast Batch', '£8.50', 'gfo/dfo', '2 sausages, 2 rashers of bacon, 2 hash browns & a fried egg in a soft white batch'),
          i('Sausage Sandwich', '£4.75', 'vgo/gfo/dfo', '2 sausages or veggie sausages on white or brown bread or a soft white batch'),
          i('Bacon Sandwich', '£4.75', 'gfo/dfo', '3 rashers of bacon on white or brown bread or a soft white batch'),
          i('Greek Yoghurt Breakfast Bowl', '£7.50', 'v/gf', 'Full fat Greek yoghurt, mixed seeds, strawberries, banana & honey'),
        ],
      },
      {
        title: 'On two toast',
        items: [
          i('2 poached or fried eggs', '£4.75', 'v/gfo/dfo'),
          i('2 scrambled eggs', '£5', 'v/gfo/dfo'),
          i('Beans', '£4.50', 'vgo/gfo'),
          i('Cheese', '£5.75', 'vgo/gfo'),
        ],
      },
      {
        title: 'Extras',
        items: [
          i('Hash brown', '£1', 'vgo/gf'),
          i('Cumberland sausage', '£1.75', 'gf/df'),
          i('Smoked back bacon', '£1.25', 'gf/df'),
          i('Black pudding', '£1', 'gf/df'),
          i('Slice of toast', '75p', 'vgo/gfo'),
          i('Baked beans', '£1', 'vg/gf'),
          i('Roasted tomato', '£1', 'vg/gf'),
          i('Tinned tomato', '£1', 'vg/gf'),
          i('Fried or poached egg', '£1', 'v/gf/df'),
          i('Scrambled egg', '£1.15', 'v/gf/dfo'),
          i('Sautéed mushrooms', '£1.50', 'vg/gf'),
          i('Smashed avocado', '£4', 'vg/gf'),
          i('Veggie sausage', '£1.75', 'vg/gf'),
          i('Halloumi slice', '£2', 'v/gf'),
          i('Sautéed spinach', '£2', 'vg/gf'),
        ],
      },
    ],
  },
  {
    id: 'pancakes',
    label: 'Pancakes & omelettes',
    groups: [
      {
        title: 'American style pancakes',
        note: 'Stack of 2 / stack of 4',
        items: [
          i('Maple syrup or chocolate sauce', '£4.50 / £6.50', 'vgo/gfo'),
          i('Smoked bacon & maple syrup', '£7 / £9', 'gfo'),
          i('Banana & Belgian chocolate sauce', '£5.50 / £7.50', 'vgo/gfo'),
          i('Greek yoghurt, strawberries, mixed seeds & honey', '£7 / £9', 'v/gfo'),
          i('Strawberries & cream', '£6 / £8', 'vgo/gfo'),
        ],
      },
      {
        title: 'Omelettes',
        items: [
          i('3 egg omelette', '£9', 'gfo/dfo', '2 fillings from ham, cheese, mushroom, red onion, mixed peppers or spinach. 2 sides from toast, hash browns, fries, beans, coleslaw, peas, salad or avocado smash. Extra fillings from £1'),
        ],
      },
      {
        title: 'Pancake extras',
        items: [
          i('Pancake', '£1'),
          i('Chocolate sauce or cream', '£1'),
          i('Banana', '£1'),
          i('Honey or maple syrup', '£1.75'),
          i('Greek yoghurt or ice cream', '£1.75'),
          i('Strawberries', '£2'),
        ],
      },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Wraps & sandwiches',
    note: 'Make it a meal: add fries & coleslaw to any of these for £4',
    groups: [
      {
        title: 'Wraps',
        note: 'Warm tortilla wrap with salad garnish',
        items: [
          i('Breaded chicken', '£7.75', 'df', 'Breaded chicken goujons, sweet chilli, iceberg lettuce, tomato & red onion'),
          i('Veggie fajita style', '£6.50', 'v/vgo', 'Peppers, red onions & mushrooms sautéed in fajita seasoning, with cheese. Add 2 breaded chicken goujons £3'),
          i('Halloumi', '£7.75', 'v', 'Fried halloumi, iceberg lettuce, tomato, red onion & sweet chilli'),
          i('Fish finger', '£7.75', 'df', 'Breaded fish fingers, iceberg lettuce & tartar sauce'),
        ],
      },
      {
        title: 'Toasties',
        note: 'On white or wholemeal, with salad garnish',
        items: [
          i('Tuna mayo, cheese & onion', '£8', 'gfo/dfo'),
          i('Ham & cheese', '£7', 'gfo/dfo'),
          i('Cheese & tomato', '£6', 'vgo/gfo/dfo'),
          i('Cheese & onion', '£6', 'vgo/gfo/dfo'),
        ],
      },
      {
        title: 'Sandwiches',
        note: 'On white or wholemeal, with salad garnish',
        items: [
          i('Fish finger', '£8', 'gfo/df', 'Iceberg & tartar sauce'),
          i('BLT', '£7', 'gfo/df', 'Bacon, lettuce, tomato & mayo'),
          i('Ham or cheese ploughman’s', '£6', 'vgo/dfo', 'Iceberg lettuce, tomato, red onion & pickle. Make it cheese & ham £8'),
          i('Avocado salad', '£7.50', 'vg/gfo', 'Mixed leaves, pepper & tomato'),
          i('Tuna mayo & cucumber', '£6.50', 'gfo/df'),
        ],
      },
    ],
  },
  {
    id: 'lunch',
    label: 'Lunch',
    groups: [
      {
        title: 'Lunch favourites',
        items: [
          i('Beef Burger', '£11', 'gfo/dfo', 'Quarter pounder in a warm brioche bun with lettuce, tomato & burger sauce, with fries & coleslaw. Add bacon £1.25, add cheese £1.50'),
          i('Playwrights Brunch', '£9', 'gfo/dfo', 'Sausage, 2 rashers of bacon, fried egg, beans, skin on fries & bread & butter. Go large with extra bacon, sausage & egg £12'),
          i('Ham, Egg & Chips', '£9', 'gf/dfo', '2 slices of roast ham, 2 fried eggs & skin on fries'),
          i('Chicken & Chips', '£11', 'gf/df', '4 breaded chicken goujons with skin on fries, salad & coleslaw'),
          i('Fish Fingers & Chips', '£8', 'gf/df', '4 breaded fish fingers & skin on fries with garden peas or beans'),
          i('Vegan Sausage or Ham & Chips', '£8', 'vg/gf', '3 vegan sausages or 3 slices of vegan ham with fries & beans'),
        ],
      },
      {
        title: 'Jacket potatoes',
        note: 'Hot buttered, with a dressed salad garnish. Extra cheese, beans or coleslaw £2',
        items: [
          i('Grated cheese', '£7', 'vgo/gf'),
          i('Baked beans', '£7', 'vg/gf'),
          i('Creamy coleslaw', '£7', 'vgo/gfo'),
          i('Tuna mayo', '£8.50', 'gf/df'),
          i('Beef chilli', '£9', 'gf'),
          i('Mixed bean chilli', '£9', 'vg/gf'),
        ],
      },
      {
        title: 'Salads',
        items: [
          i('Salad bowl', '£5', 'vgo/gfo/dfo', 'Dressed mixed leaves, tomato, cucumber, mixed pepper & red onion. Then choose your toppings:'),
          i('Grated cheese', '£2', 'vgo/gf'),
          i('2 slices ham', '£3', 'gf/df'),
          i('Creamy coleslaw', '£2', 'vgo/gf'),
          i('2 chicken goujons', '£3', 'gf'),
          i('Smashed avocado', '£2', 'vg/gf'),
          i('2 diced bacon', '£2.50', 'gf/df'),
          // The PDF marks this vg; halloumi is a cheese, and the café's other listings say v.
          i('Halloumi slice', '£2', 'v/gf'),
          i('2 vegan ham', '£3', 'v/gf'),
        ],
      },
      {
        title: 'Sides',
        items: [
          i('Homemade coleslaw', '£2', 'vgo/df/gf'),
          i('Skin on fries', '£3.50', 'vgo/gf'),
          i('Cheesy fries', '£5.50', 'vgo/dfo/gf'),
          i('Halloumi fries', '£7', 'v/gf'),
          i('Dressed side salad', '£3', 'vg/gf'),
          i('Pipers crisps', '£2', 'vgo/gf'),
        ],
      },
    ],
  },
  {
    id: 'sweet',
    label: 'Sweet treats',
    groups: [
      {
        title: 'Sweet treats',
        items: [
          i('Homemade scone', '£3.75', 'vgo', 'With clotted cream & strawberry jam'),
          i('Homemade Belgian chocolate brownie', '£4.75', 'vgo/gfo', 'Warm with chocolate sauce'),
          i('Homemade cheesecake pot', '£4.75', 'v/gf', 'See the cake fridge for today’s flavour'),
          i('Handmade traybake slice', 'from £4.50', 'vgo', 'See the cake fridge for flavours'),
          i('Afternoon tea', 'from £18pp', '', 'Pre-booked only'),
        ],
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    noDiet: true,
    note: 'Dairy, soya or gluten free oat milk. Say which when ordering',
    groups: [
      {
        title: 'Coffee',
        note: 'Small / large or takeout',
        items: [
          i('Americano', '£2.30 / £3.30'),
          i('Cappuccino', '£3.10 / £4.10'),
          i('Latte', '£3.20 / £4.20'),
          i('Flat white', '£3.30'),
          i('Mocha', '£4.50'),
          i('Espresso', '£1.80 / £2.80'),
          i('Cortado', '£2.30 / £3.30'),
          i('Espresso macchiato', '£2 / £3'),
          i('Boozy latte with cream', '£7.50'),
          i('Caramel, vanilla or hazelnut syrup', '75p'),
        ],
      },
      {
        title: 'Tea, chocolate & iced',
        items: [
          i('Pot of tea', '£2', '', 'English blend, Earl Grey, peppermint, green, red berry or lemon & ginger'),
          i('Hot chocolate', '£3.50', '', 'Add cream 80p, add marshmallows 80p'),
          i('Boozy hot chocolate with cream', '£7.50'),
          i('Iced latte', '£4.50'),
          i('Frappe, caramel or vanilla', '£5.50'),
          i('Iced americano', '£3.50'),
        ],
      },
      {
        title: 'Shakes, smoothies & juice',
        items: [
          i('Milkshake', '£5', '', 'With milk, ice cream & cream: strawberry, vanilla, chocolate or banana'),
          i('Fruit smoothie', '£5', '', 'Strawberry & banana, tropical fruit or mixed berry'),
          i('Frobishers fruit juice', '£3', '', 'Orange, apple, cranberry or summer fruits'),
        ],
      },
      {
        title: 'Cans & bottles',
        items: [
          i('Coca-Cola, Coca-Cola cherry', '£2.40'),
          i('Diet Coke, Coke Zero, Old Jamaica ginger beer', '£2.10'),
          i('Sprite, Fanta orange, Fanta lemon, Rio Light', '£2.20'),
          i('Cawston Press elderflower or cloudy apple', '£2.80'),
          i('Red Bull 250ml', '£4'),
          i('Schweppes lemonade, slimline tonic 150ml', '£1.75'),
          i('Still or sparkling water', '£1.25'),
          i('Ribena blackcurrant', '£3'),
          i('Fruit Shoot, summer fruits or orange', '£2'),
        ],
      },
      {
        title: 'Alcohol',
        note: 'Selected spirits available, please ask',
        items: [
          i('San Miguel 330ml', '£5'),
          i('Peroni GF 330ml', '£5'),
          i('Kopparberg 330ml', '£4'),
          i('Prosecco 200ml', '£8.50'),
          i('Wine 187ml', '£6'),
        ],
      },
    ],
  },
]

export const DIETS = [
  { id: 'v', label: 'Vegetarian', is: ['v', 'vg'], can: ['vo', 'vgo'] },
  { id: 'vg', label: 'Vegan', is: ['vg'], can: ['vgo'] },
  { id: 'gf', label: 'Gluten free', is: ['gf'], can: ['gfo'] },
  { id: 'df', label: 'Dairy free', is: ['df', 'vg'], can: ['dfo', 'vgo'] },
]

// 'is' | 'can' | null for one dish against one diet
export function match(item, diet) {
  if (diet.is.some((c) => item.diet.includes(c))) return 'is'
  if (diet.can.some((c) => item.diet.includes(c))) return 'can'
  return null
}

// What's in the hero photo, with each thing's "extras" price and position (% of the photo).
export const PLATE = [
  { name: 'Fried egg', price: '£1', x: 73, y: 41 },
  { name: 'Smoked back bacon', price: '£1.25', x: 62, y: 76 },
  { name: 'Cumberland sausage', price: '£1.75', x: 63, y: 60 },
  { name: 'Hash brown', price: '£1', x: 49, y: 41 },
  { name: 'Mushrooms', price: '£1.50', x: 29, y: 38 },
  { name: 'Roasted tomato', price: '£1', x: 46, y: 21 },
  { name: 'Baked beans', price: '£1', x: 21, y: 62 },
  { name: 'Slice of toast', price: '75p', x: 17, y: 27 },
]
