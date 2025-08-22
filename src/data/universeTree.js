export const universeTree = {
  name: "Universe",
  description: "The totality of space, time, matter, and energy.",
  children: [
    {
      name: "Galaxies",
      description: "Massive systems of stars, gas, dust, and dark matter.",
      children: [
        {
          name: "Milky Way",
          description: "Our home galaxy, containing our Solar System.",
          children: [
            {
              name: "Solar System",
              description: "The planetary system including Earth.",
              children: [
                {
                  name: "Earth",
                  description: "Our home planet.",
                  children: [
                    {
                      name: "Continents",
                      description: "Large landmasses on Earth.",
                      children: [
                        { name: "Asia", description: "Largest continent." },
                        { name: "Africa", description: "Second largest continent." },
                        { name: "Europe", description: "A continent rich in history." },
                        { name: "North America", description: "Home to diverse cultures." },
                        { name: "South America", description: "Known for the Amazon rainforest." },
                        { name: "Australia", description: "Smallest continent." },
                        { name: "Antarctica", description: "Icy southernmost continent." }
                      ]
                    },
                    {
                      name: "Oceans",
                      description: "Vast bodies of salt water.",
                      children: [
                        { name: "Pacific Ocean", description: "Largest ocean." },
                        { name: "Atlantic Ocean", description: "Second largest ocean." },
                        { name: "Indian Ocean", description: "Third largest ocean." },
                        { name: "Southern Ocean", description: "Encircles Antarctica." },
                        { name: "Arctic Ocean", description: "Smallest ocean." }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: "Andromeda",
          description: "Nearest major galaxy to the Milky Way."
        }
      ]
    },
    {
      name: "Life",
      description: "All living things in the universe.",
      children: [
        {
          name: "Plants",
          description: "Photosynthetic organisms.",
          children: [
            { name: "Trees", description: "Tall, perennial plants." },
            { name: "Flowers", description: "Blooming plants." }
          ]
        },
        {
          name: "Animals",
          description: "Multicellular organisms that move.",
          children: [
            { name: "Mammals", description: "Warm-blooded vertebrates." },
            { name: "Birds", description: "Feathered vertebrates." },
            { name: "Fish", description: "Aquatic vertebrates." }
          ]
        }
      ]
    },
    {
      name: "Technology",
      description: "Tools and machines created by intelligent beings.",
      children: [
        {
          name: "Computers",
          description: "Electronic devices for processing data.",
          children: [
            { name: "Hardware", description: "Physical components." },
            { name: "Software", description: "Programs and operating systems." }
          ]
        },
        {
          name: "Internet",
          description: "Global network connecting computers."
        }
      ]
    }
  ]
};
