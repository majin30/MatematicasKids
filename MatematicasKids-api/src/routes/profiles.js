const router = require("express").Router();
const { prisma } = require("../shared/db");
const { z } = require("zod");

const CreateProfile = z.object({
  name: z.string().min(1),
  ageGroup: z.enum(["4-6", "7-8", "9-10"]),
  avatar: z.string().optional(),
});

router.post("/", async (req, res, next) => {
  try {
    const body = CreateProfile.parse(req.body);

    const child = await prisma.childProfile.create({
      data: {
        ...body,
        progress: { create: {} },
        settings: { create: {} },
      },
      include: { progress: true, settings: true },
    });

    res.status(201).json(child);
  } catch (e) {
    next(e);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const children = await prisma.childProfile.findMany({
      orderBy: { createdAt: "desc" },
      include: { progress: true, settings: true },
    });
    res.json(children);
  } catch (e) {
    next(e);
  }
});

router.get("/:childId", async (req, res, next) => {
  try {
    const childId = req.params.childId;
    const child = await prisma.childProfile.findUnique({
      where: { id: childId },
      include: { progress: true, settings: true },
    });
    if (!child) return res.status(404).json({ error: "Child not found" });
    res.json(child);
  } catch (e) {
    next(e);
  }
});

router.put("/:childId", async (req, res, next) => {
  try {
    const childId = req.params.childId;
    const body = CreateProfile.partial().parse(req.body);

    const updated = await prisma.childProfile.update({
      where: { id: childId },
      data: body,
      include: { progress: true, settings: true },
    });

    res.json(updated);
  } catch (e) {
    next(e);
  }
});

router.delete("/:childId", async (req, res, next) => {
  try {
    const childId = req.params.childId;

    await prisma.attempt.deleteMany({ where: { childId } });
    await prisma.settings.deleteMany({ where: { childId } });
    await prisma.progress.deleteMany({ where: { childId } });
    await prisma.childProfile.delete({ where: { id: childId } });

    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
