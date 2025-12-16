import { Router } from "express";
import { prisma } from "../prisma.js";
import { z } from "zod";

export const settingsRouter = Router();

const UpsertSettings = z.object({
  childId: z.string().min(1),
  ageGroup: z.enum(["4-6", "7-8", "9-10"]).optional(),
  themeName: z.string().min(1).optional(),
  soundOn: z.boolean().optional(),
});

settingsRouter.get("/:childId", async (req, res) => {
  const { childId } = req.params;

  const s = await prisma.settings.findUnique({ where: { childId } });

  if (!s) {
    return res.json({
      childId,
      ageGroup: "7-8",
      themeName: "Ocean",
      soundOn: true,
    });
  }

  res.json({
    childId: s.childId,
    ageGroup: s.ageGroup,
    themeName: s.themeName,
    soundOn: s.soundOn,
  });
});

settingsRouter.post("/", async (req, res) => {
  const body = UpsertSettings.parse(req.body);

  const saved = await prisma.settings.upsert({
    where: { childId: body.childId },
    update: {
      ...(body.ageGroup ? { ageGroup: body.ageGroup } : {}),
      ...(body.themeName ? { themeName: body.themeName } : {}),
      ...(typeof body.soundOn === "boolean" ? { soundOn: body.soundOn } : {}),
    },
    create: {
      childId: body.childId,
      ageGroup: body.ageGroup ?? "7-8",
      themeName: body.themeName ?? "Ocean",
      soundOn: typeof body.soundOn === "boolean" ? body.soundOn : true,
    },
  });

  res.json({
    childId: saved.childId,
    ageGroup: saved.ageGroup,
    themeName: saved.themeName,
    soundOn: saved.soundOn,
  });
});
