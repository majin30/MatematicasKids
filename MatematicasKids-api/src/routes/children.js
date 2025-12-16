import { Router } from "express";
import { prisma } from "../prisma.js";

export const childrenRouter = Router();

childrenRouter.post("/", async (req, res) => {
  const name = (req.body?.name || "Kid").toString();
  const child = await prisma.child.create({ data: { name } });

  // crea progress por default
  await prisma.progress.create({
    data: { childId: child.id },
  });

  res.json({ childId: child.id, name: child.name });
});

childrenRouter.get("/:childId", async (req, res) => {
  const { childId } = req.params;
  const child = await prisma.child.findUnique({ where: { id: childId } });
  if (!child) return res.status(404).json({ error: "Child not found" });
  res.json({ childId: child.id, name: child.name });
});
