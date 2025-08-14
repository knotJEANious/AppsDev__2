import React from "react";
import "./App.css";
import ProductCard from "./ProductCard";

function App() {
  // Array of product objects
  const products = [
    {
      image: "https://cdn-contents.weverseshop.io/public/shop/4deb69479332e5ec7c17b3b87ac061ee.png?w=720&q=95",
      name: "SVT Face Plush Keyring",
      price: 1118.967,
      description: "Adorable keyring featuring your favorite SVT member’s face in soft plush form. Perfect for fans who want to carry a piece of their bias everywhere they go.",
    },
    {
      image: "https://cdn-contents.weverseshop.io/public/shop/bc3d2f9bd44ea768437ff361060d6e7b.png?w=720&q=95",
      name: "SVT CARAT MEMBERSHIP",
      price: 1118.967,
      description: "Exclusive fan club membership giving access to perks, content, and special events. Perfect for dedicated fans who want to deepen their connection with SVT.",
    },
    {
      image: "https://cdn-contents.weverseshop.io/public/shop/e27e0a18de36499a7ad0136a4a7cca58.png?w=720&q=95",
      name: "SVT 5th Album 'HAPPY BURSTDAY' (Set)",
      price: 2884.171,
      description: "Complete set of SVT’s 5th album with all tracks and collectible goodies. Perfect for fans who want to own the latest music and memorabilia from their favorite group.",
    },
    {
      image: "https://cdn-contents.weverseshop.io/public/shop/43b62b0b4b212533952d5cfbbacbf3b1.png?w=720&q=95",
      name: "SVT JEONGHAN 'WANDERLUST' PHOTOBOOK",
      price: 2014.369,
      description: "Stunning photo collection showcasing Jeonghan’s visuals and concept shots. A must-have for fans who appreciate high-quality photography and artistic presentation.",
    },
    {
      image: "https://cdn-contents.weverseshop.io/public/shop/8179496d45cd71ce86c790e90fd4b5d7.png?w=720&q=95",
      name: "SVT Umbrella",
      price: 1566.668,
      description: "Stylish and durable umbrella featuring official SVT designs for fans on the go. Perfect for rainy days or as a collectible item.",
    },
    {
      image: "https://cdn-contents.weverseshop.io/public/shop/1a8734861fe68a35e43ca57d1ba25f85.png?w=720&q=95",
      name: "SVT OFFICIAL LIGHT STICK VER.3",
      price: 2193.563,
      description: "Official light stick to shine bright at concerts and show your support for SVT. A must-have for any true fan, enhancing the concert experience with its vibrant light display.",
    },
  ];

  return (
    <div className="app">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}

export default App;
