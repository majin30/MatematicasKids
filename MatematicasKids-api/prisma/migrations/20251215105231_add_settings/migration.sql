/*
  Warnings:

  - You are about to drop the `ChildProfile` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `sound` on the `Settings` table. All the data in the column will be lost.
  - You are about to drop the column `theme` on the `Settings` table. All the data in the column will be lost.
  - You are about to drop the column `vibration` on the `Settings` table. All the data in the column will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "ChildProfile";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "Child" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL DEFAULT 'Kid',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Attempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "childId" TEXT NOT NULL,
    "op" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" INTEGER NOT NULL,
    "correct" BOOLEAN NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Attempt_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Attempt" ("answer", "childId", "correct", "createdAt", "id", "op", "question") SELECT "answer", "childId", "correct", "createdAt", "id", "op", "question" FROM "Attempt";
DROP TABLE "Attempt";
ALTER TABLE "new_Attempt" RENAME TO "Attempt";
CREATE TABLE "new_Progress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "childId" TEXT NOT NULL,
    "totalCorrect" INTEGER NOT NULL DEFAULT 0,
    "totalWrong" INTEGER NOT NULL DEFAULT 0,
    "currentStreak" INTEGER NOT NULL DEFAULT 0,
    "bestStreak" INTEGER NOT NULL DEFAULT 0,
    "addCorrect" INTEGER NOT NULL DEFAULT 0,
    "subCorrect" INTEGER NOT NULL DEFAULT 0,
    "mulCorrect" INTEGER NOT NULL DEFAULT 0,
    "divCorrect" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Progress_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Progress" ("addCorrect", "bestStreak", "childId", "currentStreak", "divCorrect", "id", "mulCorrect", "subCorrect", "totalCorrect", "totalWrong", "updatedAt") SELECT "addCorrect", "bestStreak", "childId", "currentStreak", "divCorrect", "id", "mulCorrect", "subCorrect", "totalCorrect", "totalWrong", "updatedAt" FROM "Progress";
DROP TABLE "Progress";
ALTER TABLE "new_Progress" RENAME TO "Progress";
CREATE UNIQUE INDEX "Progress_childId_key" ON "Progress"("childId");
CREATE TABLE "new_Settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "childId" TEXT NOT NULL,
    "ageGroup" TEXT NOT NULL DEFAULT '7-8',
    "themeName" TEXT NOT NULL DEFAULT 'Ocean',
    "soundOn" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Settings_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Settings" ("childId", "createdAt", "id", "updatedAt") SELECT "childId", "createdAt", "id", "updatedAt" FROM "Settings";
DROP TABLE "Settings";
ALTER TABLE "new_Settings" RENAME TO "Settings";
CREATE UNIQUE INDEX "Settings_childId_key" ON "Settings"("childId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
