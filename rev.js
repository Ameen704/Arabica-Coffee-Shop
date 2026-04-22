const reviews = [
  {
    id: 1,
    name: "john deo",
    review:
      "this coffee website offers a flavorful journey for every coffee lover. Their commitment to quality shines through in each cup, delivering rich and nuanced flavors that awaken the senses. With a user-friendly interface.",
    img: "image/man.jpg",
  },
  {
    id: 2,
    name: "Marina",
    review:
      "This fantastic coffee website offers an exceptional experiencecharacterized by flavor diversity and high quality. Explore theirstunning offerings of carefully selected coffee, and enjoy its richand distinctive flavors that captivate the senses.",
    img: "image/mara.jpeg",
  },
  {
    id: 3,
    name: "jumana",
    review:
      "This coffee website delivers top-notch quality and a diverseselection that caters to every coffee enthusiast. With easynavigation and flavorful offerings, it’s a must-visit for coffeelovers seeking variety and excellence in every cup.",
    img: "image/40.jpg",
  },
  {
    id: 4,
    name: "Abdulrahman Mohamed",
    review:
      "This website dedicated to coffee takes you on a delightful voyage of flavors, promising top-notch quality evident in every sip. It offers a rich array of tastes that tantalize your palate and invigorate your senses, all wrapped up in a user-friendly interface.",
    img: "image/30.png",
  },
  {
    id: 5,
    name: "Ameen",
    review:
      "I recently purchased Kopi Luwak as a gift for my Father, he had been wanting to try it for a long time and was so excited when he opened it. You could smell the coffee through the wrapping paper and when he tried it, he loved it. ",
    img: "image/0001.jpg",
  },
  {
    id: 6,
    name: "Mohamed Saeed",
    review:
      "I recently purchased Kopi Luwak as a gift for my Father, he had been wanting to try it for a long time and was so excited when he opened it. You could smell the coffee through the wrapping paper and when he tried it, he loved it. ",
    img: "image/32.png",
  },
  {
    id: 7,
    name: "Ali Mohamed",
    review:
      "I recently purchased Kopi Luwak as a gift for my Father, he had been wanting to try it for a long time and was so excited when he opened it. You could smell the coffee through the wrapping paper and when he tried it, he loved it. ",
    img: "image/33.png",
  },
  {
    id: 8,
    name: "Emma",
    review:
      "I recently purchased Kopi Luwak as a gift for my Father, he had been wanting to try it for a long time and was so excited when he opened it. You could smell the coffee through the wrapping paper and when he tried it, he loved it. ",
    img: "image/34.jpg",
  },
  {
    id: 9,
    name: "Caroline",
    review:
      "I recently purchased Kopi Luwak as a gift for my Father, he had been wanting to try it for a long time and was so excited when he opened it. You could smell the coffee through the wrapping paper and when he tried it, he loved it. ",
    img: "image/36.jpg",
  },
];
let currentIndex = 0;
const numReviews = reviews.length;

const updateDisplay = () => {
  const displayReviews = [
    reviews[currentIndex % numReviews],
    reviews[(currentIndex + 1) % numReviews],
    reviews[(currentIndex + 2) % numReviews],
  ];

  displayReviews.forEach((review, index) => {
    const picElem = document.getElementById(`pic${index + 1}`);
    const nameElem = document.getElementById(`name${index + 1}`);
    const pElem = document.getElementById(`p${index + 1}`);

    picElem.src = review.img;
    nameElem.textContent = review.name;
    pElem.textContent = review.review;
  });
};

const nextReviews = () => {
  currentIndex++;
  updateDisplay();
};

const prevReviews = () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = 0;
  }
  updateDisplay();
};

const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const shop = document.getElementById("shop");
const Order = document.getElementById("Order");

prevButton.addEventListener("click", prevReviews);
nextButton.addEventListener("click", nextReviews);

shop.addEventListener("click", () => {
  window.location.href = "menu/menu.html";
});
Order.addEventListener("click", () => {
  window.location.href = "menu/menu.html";
});
updateDisplay();
