import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  // Public mode: always return a guest session (no auth required).
  res.status(200).json({
    id: "000000000000000000000000",
    name: "Guest",
    email: "guest@local",
  });
}
