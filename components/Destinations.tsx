"use client";

import React, { useState } from "react";
import BookingModal from "./Booking-modal";

// Expanded to 8 destinations with descriptions and 4 images each
const destinations = [
  {
    id: 1,
    name: "Kyoto",
    country: "Japan",
    price: "$1,200",
    rating: "4.9",
    description:
      "Experience the heart of traditional Japan. Wander through ancient temples, serene bamboo forests, and historic geisha districts. Kyoto is a perfect blend of tranquility and rich cultural heritage.",
    images: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 2,
    name: "Santorini",
    country: "Greece",
    price: "$1,850",
    rating: "4.8",
    description:
      "Famous for its stunning white-washed buildings and breathtaking sunsets over the Aegean Sea. Relax on volcanic beaches, explore ancient ruins, and enjoy world-class Mediterranean cuisine.",
    images: [
      // 1. Iconic Blue Domes (Oia)
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
      // 2. Breathtaking Sunset over the Sea
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      // 3. Classic White Architecture
      "https://images.unsplash.com/photo-1504512485720-7d83a16ee930?auto=format&fit=crop&w=800&q=80",
      // 4. Cliffside View with Cruise Ship
      "https://images.unsplash.com/photo-1512495039889-52a3b799c9bc?auto=format&fit=crop&w=800&q=80",
    ],
  },

  {
    id: 3,
    name: "Bali",
    country: "Indonesia",
    price: "$950",
    rating: "4.9",
    description:
      "The Island of the Gods. From lush rice terraces and sacred temples to world-class surfing and yoga retreats, Bali offers an unforgettable tropical escape for every type of traveler.",
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-c6a4d1424b94?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 4,
    name: "Swiss Alps",
    country: "Switzerland",
    price: "$2,100",
    rating: "5.0",
    description:
      "A paradise for nature lovers and adrenaline junkies alike. Ski down pristine slopes in winter or hike through vibrant alpine meadows in summer, all surrounded by majestic snow-capped peaks.",
    images: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 5,
    name: "Paris",
    country: "France",
    price: "$1,400",
    rating: "4.7",
    description:
      "The City of Light. Marvel at the Eiffel Tower, explore the world-famous Louvre museum, and lose yourself in charming cobblestone streets filled with cafes, bakeries, and romance.",
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 6,
    name: "Machu Picchu",
    country: "Peru",
    price: "$1,600",
    rating: "4.9",
    description:
      "Step back in time at this 15th-century Inca citadel nestled high in the Andes Mountains. Hike the legendary Inca Trail and witness breathtaking views of ancient ruins and cloud forests.",
    images: [
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531065208531-4036c0dba3ca?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 7,
    name: "Maldives",
    country: "South Asia",
    price: "$2,500",
    rating: "5.0",
    description:
      "Ultimate luxury and relaxation. Stay in overwater bungalows, snorkel in crystal-clear turquoise waters, and enjoy pristine white-sand beaches. A true bucket-list destination.",
    images: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 8,
    name: "New York",
    country: "USA",
    price: "$1,300",
    rating: "4.8",
    description:
      "The city that never sleeps. From the bright lights of Times Square to the serene paths of Central Park, NYC offers iconic landmarks, world-class entertainment, and endless energy.",
    images: [
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 9,
    name: "Tokyo",
    country: "Japan",
    price: "$1,450",
    rating: "4.8",
    description:
      "A mesmerizing blend of ultra-modern technology and deep-rooted tradition. Explore neon-lit streets, serene shrines, and enjoy the best sushi in the world in this bustling metropolis.",
    images: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 10,
    name: "Rome",
    country: "Italy",
    price: "$1,350",
    rating: "4.7",
    description:
      "The Eternal City. Walk through thousands of years of history at the Colosseum, toss a coin in the Trevi Fountain, and eat authentic pasta in the charming cobblestone piazzas.",
    images: [
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 11,
    name: "Cape Town",
    country: "South Africa",
    price: "$1,600",
    rating: "4.9",
    description:
      "A breathtaking coastal city dominated by the flat-topped Table Mountain. Enjoy pristine beaches, world-class wineries, and see penguins in their natural habitat at Boulders Beach.",
    images: [
      "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576485375217-d6a95e34d043?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 12,
    name: "Dubai",
    country: "UAE",
    price: "$1,900",
    rating: "4.8",
    description:
      "The pinnacle of luxury and futuristic architecture. Marvel at the Burj Khalifa, shop in massive malls, and take a thrilling jeep safari across the golden desert dunes.",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508847154043-be5407fcaa5a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 13,
    name: "Reykjavik",
    country: "Iceland",
    price: "$2,200",
    rating: "4.9",
    description:
      "The land of fire and ice. Chase the mesmerizing Northern Lights, soak in the famous Blue Lagoon geothermal spa, and explore dramatic volcanic landscapes and massive waterfalls.",
    images: [
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520769945061-0a448c463865?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 14,
    name: "Sydney",
    country: "Australia",
    price: "$1,750",
    rating: "4.7",
    description:
      "A vibrant harbour city known for its iconic Opera House and Harbour Bridge. Surf at Bondi Beach, explore the historic Rocks district, and enjoy a relaxed outdoor lifestyle.",
    images: [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524820197278-540916411e20?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523428096881-5bd79d043006?auto=format&fit=crop&w=800&q=80",
    ],
  },
];

export default function Destinations() {
  // State to track which destination is currently clicked
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDest, setSelectedDest] = useState<
    (typeof destinations)[0] | null
  >(null);

  // Prevent background scrolling when modal is open
  React.useEffect(() => {
    if (selectedDest) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedDest]);

  return (
    <section id="destinations" className="tl-dest-section">
      <div className="tl-dest-glow" aria-hidden="true" />

      <div className="tl-dest-header">
        <h2 className="tl-dest-title">Trending Destinations</h2>
        <p className="tl-dest-subtitle">
          Handpicked places loved by our community. Click on any card to explore
          the gallery and details.
        </p>
      </div>

      <div className="tl-dest-grid">
        {destinations.map((dest, index) => (
          <div
            key={dest.id}
            className="tl-dest-card"
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => setSelectedDest(dest)} // Click handler
          >
            <div className="tl-dest-img-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dest.images[0]}
                alt={`${dest.name}, ${dest.country}`}
                className="tl-dest-img"
                loading="lazy"
              />
              <div className="tl-dest-overlay" />
              <div className="tl-dest-rating">🌟 {dest.rating}</div>
            </div>

            <div className="tl-dest-info">
              <div>
                <h3 className="tl-dest-name">{dest.name}</h3>
                <p className="tl-dest-country">{dest.country}</p>
              </div>
              <div className="tl-dest-price-wrap">
                <span className="tl-dest-price-label">from</span>
                <span className="tl-dest-price">{dest.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== MODAL / POPUP ===== */}
      {selectedDest && (
        <div className="tl-modal-overlay" onClick={() => setSelectedDest(null)}>
          {/* Stop propagation so clicking inside the modal doesn't close it */}
          <div
            className="tl-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="tl-modal-close"
              onClick={() => setSelectedDest(null)}
            >
              ✕
            </button>

            <div className="tl-modal-gallery">
              <img
                src={selectedDest.images[0]}
                alt="Main view"
                className="tl-modal-img-main"
              />
              <div className="tl-modal-thumbnails">
                {selectedDest.images.slice(1).map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`View ${i + 2}`}
                    className="tl-modal-img-thumb"
                  />
                ))}
              </div>
            </div>

            <div className="tl-modal-info">
              <div className="tl-modal-header">
                <div>
                  <h2 className="tl-modal-title">{selectedDest.name}</h2>
                  <p className="tl-modal-country">📍 {selectedDest.country}</p>
                </div>
                <div className="tl-modal-price-box">
                  <span className="tl-modal-price-label">Avg. Price</span>
                  <span className="tl-modal-price">{selectedDest.price}</span>
                </div>
              </div>

              <p className="tl-modal-desc">{selectedDest.description}</p>

              {/* Look how we force it to be side-by-side with flex-row and make padding smaller */}
              <div className="tl-modal-actions flex flex-nowrap gap-3 mt-4">
                <button
                  onClick={() => setIsModalOpen(true)} // Replace with your actual booking state (isBookingOpen)
                  className="flex-1 py-2.5 px-4 rounded-full font-bold text-sm text-white bg-gradient-to-r  from-indigo-700 to-pink-500 hover:opacity-90 transition-all"
                >
                  Book this trip
                </button>

                <button
                  onClick={() => setSelectedDest(null)}
                  className="px-6 py-2.5 rounded-full font-bold text-sm text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  Close
                </button>
                <BookingModal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  tripName={selectedDest?.name || "Your Trip"}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
