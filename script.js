document.addEventListener("DOMContentLoaded", () => {
  // Fake API fetch simulation
  const fetchCars = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            name: "TOYOTA SUPRA",
            image: "toyota.jpg",
            description: "The Toyota Supra is a legendary Japanese sports car with a turbocharged engine and sleek design.",
            price: "₱ 3,800,000"
          },
          {
            name: "FORD MUSTANG",
            image: "ford.jpg",
            description: "The Ford Mustang is an American muscle car icon, known for its raw power and aggressive style.",
            price: "₱ 2,950,000"
          },
          {
            name: "TESLA MODEL S",
            image: "tesla.jpg",
            description: "The Tesla Model S is a luxury electric sedan offering long range, cutting-edge technology, and instant torque.",
            price: "₱ 4,200,000"
          },
          {
            name: "BMW M3",
            image: "bmw.jpg",
            description: "The BMW M3 is a high-performance version of the 3 Series, combining luxury and track-ready power.",
            price: "₱ 5,100,000"
          },
          {
            name: "AUDI R8",
            image: "audi.jpg",
            description: "The Audi R8 delivers exotic-car performance and everyday usability with a powerful V10 engine.",
            price: "₱ 9,500,000"
          },
          {
            name: "NISSAN GT-R",
            image: "nissan.jpg",
            description: "Nicknamed ‘Godzilla,’ the Nissan GT-R is a powerhouse of performance with advanced AWD and twin-turbo V6.",
            price: "₱ 7,300,000"
          },
          {
            name: "LAMBORGHINI HURACÁN",
            image: "lamborghini.jpeg",
            description: "The Lamborghini Huracán is a bold supercar featuring a roaring V10 and aerodynamic design.",
            price: "₱ 15,000,000"
          },
          {
            name: "FERRARI 488 GTB",
            image: "ferrari.jpeg",
            description: "Ferrari’s 488 GTB combines Italian craftsmanship and twin-turbo V8 power for unmatched speed and grace.",
            price: "₱ 16,800,000"
          },
          {
            name: "PORSCHE 911 TURBO S",
            image: "porsche.jpeg",
            description: "The Porsche 911 Turbo S offers blistering acceleration and precision handling wrapped in timeless design.",
            price: "₱ 12,400,000"
          },
          {
            name: "MERCEDES-AMG GT",
            image: "mercedes.jpg",
            description: "The Mercedes-AMG GT blends luxury with performance, powered by a handcrafted AMG V8 engine.",
            price: "₱ 10,500,000"
          }
        ]);
      }, 1000);
    });
  };

  // Render function
  const renderCars = (cars) => {
    const carsContainer = document.getElementById("cars-container");

    const carsHTML = cars.map(car => `
      <div class="car-card">
        <img src="${car.image}" alt="${car.name}">
        <div class="car-name">${car.name}</div>
        <div class="car-description">${car.description}</div>
        <div class="car-price">${car.price}</div>
      </div>
    `).join("");

    carsContainer.innerHTML = carsHTML;
  };

  // Fetch and render cars
  fetchCars()
    .then(cars => renderCars(cars))
    .catch(error => {
      console.error("Error fetching cars:", error);
      document.getElementById("cars-container").innerHTML = `
        <div class="error">Failed to load cars. Please try again later.</div>
      `;
    });
});