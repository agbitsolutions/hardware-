import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      name: "Electric Drill",
      description: "Powerful 750W hammer drill with variable speed and ergonomic grip.",
      price: 2500,
      stock: 15,
      image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=800&auto=format&fit=crop",
      category: "Power Tools"
    },
    {
      name: "Professional Toolkit",
      description: "150-piece chrome vanadium steel tool set in a durable carry case.",
      price: 4500,
      stock: 8,
      image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=800&auto=format&fit=crop",
      category: "Hand Tools"
    },
    {
      name: "Safety Helmet",
      description: "High-density polyethylene safety helmet with adjustable suspension.",
      price: 450,
      stock: 50,
      image: "https://images.unsplash.com/photo-1584467735815-f778f274e296?q=80&w=800&auto=format&fit=crop",
      category: "Safety Gear"
    },
    {
      name: "Angle Grinder",
      description: "4.5 inch high-performance angle grinder for metal and stone cutting.",
      price: 3200,
      stock: 12,
      image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?q=80&w=800&auto=format&fit=crop",
      category: "Power Tools"
    }
  ];

  console.log('Seeding products...');
  
  for (const product of products) {
    await prisma.product.create({
      data: product
    });
    console.log(`Created product: ${product.name}`);
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
