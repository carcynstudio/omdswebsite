// Real guest reviews, kept verbatim in the language they were written in —
// translating a customer's actual words would misrepresent the review.

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const weddingTestimonials: Testimonial[] = [
  {
    quote:
      "We are SO glad we chose Oh My Desserts for our wedding! We decided to do a churro cart in lieu of a traditional wedding cake, and it was honestly the perfect addition to our night. Everything from the setup to the service was seamless, the churros tasted amazing, and they brought such great energy. Our guests loved it and so did we! Such a fun and memorable touch to our wedding. I would absolutely recommend them to anyone looking for something unique and delicious for their event! 🤍",
    name: "Kristen B.",
    role: "Wedding, Riviera Maya",
  },
  {
    quote:
      "Professional, communicative and have delicious products. Love working with this team for our Mexico weddings. The couples and guests always rave. Looking forward to working with them again in the future.",
    name: "Vacay Mode Travels",
    role: "Wedding, Cancún",
  },
  {
    quote:
      "We had our wedding last Friday 10/17 in Cancun Mexico. We hired Oh My Desserts to come at 9pm and serve churros for our guests. They were a huge hit! Not only were the churros absolutely delicious but they were all so friendly and nice. I could not get enough and kept going to get more churros. If we ever did an event in Cancun we would 100% rehire Oh My Desserts. So easy to work with and again some of the best churros I have ever had. All our guests kept raving about the churros! Thank you so much.",
    name: "Alexandria R.",
    role: "Wedding, Cancún",
  },
];

export const celebrationTestimonials: Testimonial[] = [
  {
    quote:
      "Celebramos el aniversario de 30 años de mi hermana. ¡Todo estuvo perfecto! Muchas gracias Cynthia por hacer todo el proceso tan fácil. Todos muy amables. ¡Altamente recomendados! ❤️❤️",
    name: "Martha García",
    role: "30th Anniversary Celebration, Cancún",
  },
];
