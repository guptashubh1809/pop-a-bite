// Edit public business details here. Never put passwords or Razorpay secret keys in this file.
//
// Notes:
//  - Ingredient lists are in descending order of batch weight, as FSSAI requires. Re-sort if a recipe changes.
//  - The "No artificial colours, flavours or preservatives" claim on the site is true only while every
//    supplier is confirmed to supply ingredients without additives (see the change plan, section 11).
//  - Use the word "organic" for jaggery only if it is certified organic.
window.POPABITE = {
  whatsappNumber: '917889484101', // Country code + number, digits only; for example 91 followed by 10 digits.
  deliveryInformation: '',

  // Kitchen status shown under the opening headline. Set kitchenOpen to false when Maa is fully booked,
  // and change kitchenStatus to something like 'Kitchen full this week. Back on 15 Nov'.
  kitchenOpen: true,
  kitchenStatus: 'Kitchen open · Freshly prepared for every order',

  // Pickup: the area name only, for example 'Gandhi Nagar'. Never the full home address;
  // the exact location is shared on WhatsApp after the order is confirmed.
  pickupArea: '',

  // Customer reviews. The section stays hidden until at least one is added.
  // Only add real messages, with the customer's permission. Use first name and area only.
  // Example: { quote: 'Tasted exactly like my nani’s.', name: 'Neha', place: 'Gandhi Nagar' }
  reviews: [],

  products: [
    {
      id: 'ladoo-one',
      name: 'Haldi Ladoo',
      description: 'Whole wheat, jowar, turmeric and nuts, roasted in desi cow ghee.',
      priceLabel: '₹500',
      price: 500,
      packSize: '500 g',
      highlight: '9.35 g protein per 100 g',
      ingredients: 'Whole wheat flour, cow ghee, jaggery, turmeric, gond (edible gum), almonds, cashews, coconut, makhana (fox nuts), cardamom, black pepper.',
      allergens: 'Contains nuts (almonds, cashews), dairy (ghee), gluten (wheat).',
      storage: 'Store at room temperature away from direct sunlight. Shelf life: 3 months.',
      nutrition: [
        ['Energy', '481.33 kcal'],
        ['Protein', '9.35 g'],
        ['Carbohydrate', '53.36 g'],
        ['Total sugars', '16.44 g'],
        ['Added sugars', '15.12 g'],
        ['Dietary fibre', '5.34 g'],
        ['Total fat', '25.61 g'],
        ['Saturated fat', '10.42 g'],
        ['Monounsaturated fat', '9.22 g'],
        ['Polyunsaturated fat', '4.98 g'],
        ['Trans fat', '<0.01 g'],
        ['Cholesterol', '13 mg'],
        ['Sodium', '16.7 mg']
      ],
      image: 'images/haldi-ladoo.jpg',
      paymentUrl: ''
    },
    {
      id: 'sund',
      name: 'Jammu Sund',
      description: 'A traditional Jammu sweet made with dry fruits, seeds, gond and dry ginger.',
      priceLabel: '₹550',
      price: 550,
      packSize: '500 g',
      highlight: '12.65 g protein per 100 g',
      ingredients: 'Cow ghee, almonds, cashews, raisins, dates, coconut, gond (edible gum), jaggery, melon seeds, poppy seeds, dry ginger powder.',
      allergens: 'Contains nuts (almonds, cashews), dairy (ghee), gluten free.',
      storage: 'Store at room temperature away from direct sunlight. Shelf life: 3 months.',
      nutrition: [
        ['Energy', '579.54 kcal'],
        ['Protein', '12.65 g'],
        ['Carbohydrate', '41.2 g'],
        ['Total sugars', '17.52 g'],
        ['Added sugars', '<1 g'],
        ['Dietary fibre', '12.26 g'],
        ['Total fat', '40.46 g'],
        ['Saturated fat', '19.12 g'],
        ['Monounsaturated fat', '12.52 g'],
        ['Polyunsaturated fat', '8.11 g'],
        ['Trans fat', '<0.01 g'],
        ['Cholesterol', '28.2 mg'],
        ['Sodium', '10.2 mg']
      ],
      image: 'images/sund.jpg',
      paymentUrl: ''
    },
    {
      id: 'ladoo-two',
      name: 'Sattu Ladoo',
      description: 'Roasted chana sattu, makhana and nuts, blended with desi cow ghee.',
      priceLabel: '₹500',
      price: 500,
      packSize: '500 g',
      highlight: '14.21 g protein per 100 g',
      ingredients: 'Chana, cow ghee, jaggery, almonds, cashews, makhana (fox nuts), coconut, cardamom, black pepper.',
      allergens: 'Contains nuts (almonds, cashews), dairy (ghee), gluten free.',
      storage: 'Store at room temperature away from direct sunlight. Shelf life: 3 months.',
      nutrition: [
        ['Energy', '447.5 kcal'],
        ['Protein', '14.21 g'],
        ['Carbohydrate', '58.92 g'],
        ['Total sugars', '18.77 g'],
        ['Added sugars', '18.42 g'],
        ['Dietary fibre', '9.16 g'],
        ['Total fat', '17.22 g'],
        ['Saturated fat', '8.32 g'],
        ['Monounsaturated fat', '6.26 g'],
        ['Polyunsaturated fat', '2.13 g'],
        ['Trans fat', '<0.01 g'],
        ['Cholesterol', '16.3 mg'],
        ['Sodium', '13.3 mg']
      ],
      image: 'images/sattu-ladoo.jpg',
      paymentUrl: ''
    }
  ]
};
