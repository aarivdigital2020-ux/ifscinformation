import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  await prisma.bankBranch.createMany({
    data: [
      {
        bankName: "State Bank of India",
        ifscCode: "SBIN0001234",
        branch: "Main Branch",
        city: "Hyderabad",
        state: "Telangana",
        address: "MG Road, Hyderabad",
        contact: "1800-1234"
      },
      {
        bankName: "HDFC Bank",
        ifscCode: "HDFC0005678",
        branch: "Anna Nagar",
        city: "Chennai",
        state: "Tamil Nadu",
        address: "Anna Nagar West, Chennai",
        contact: "1800-2020"
      },
      {
        bankName: "ICICI Bank",
        ifscCode: "ICIC0009101",
        branch: "MG Road",
        city: "Bangalore",
        state: "Karnataka",
        address: "MG Road, Bangalore",
        contact: "1800-1080"
      },
      {
        bankName: "Axis Bank",
        ifscCode: "UTIB0001111",
        branch: "Connaught Place",
        city: "Delhi",
        state: "Delhi",
        address: "CP, New Delhi",
        contact: "1800-500"
      },
      {
        bankName: "Punjab National Bank",
        ifscCode: "PUNB0002222",
        branch: "Park Street",
        city: "Kolkata",
        state: "West Bengal",
        address: "Park Street Area",
        contact: "1800-180-222"
      }
    ]
  })

  console.log("Seeding completed ✔")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })