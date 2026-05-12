import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const query = searchParams.get("q") || ""

    if (!query) {
      return Response.json({ data: [] })
    }

    const results = await prisma.bankBranch.findMany({
      where: {
        OR: [
          { ifscCode: { contains: query, mode: "insensitive" } },
          { bankName: { contains: query, mode: "insensitive" } },
          { branch: { contains: query, mode: "insensitive" } },
          { city: { contains: query, mode: "insensitive" } },
          { state: { contains: query, mode: "insensitive" } }
        ]
      },
      take: 20
    })

    return Response.json({ data: results })

  } catch (error) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    )
  }
}