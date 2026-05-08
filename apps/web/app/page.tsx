import { prisma } from "@repo/db/client";
console.log(process.env.DATABASE_URL);

export default async function Home() {
  const user = await prisma.user.findMany({
    select: {
      username: true,
    },
  });
  return <div>{JSON.stringify(user)}</div>;
}
