/*
  Warnings:

  - You are about to drop the `Attempt` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Child` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Progress` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropIndex
DROP INDEX "Progress_childId_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Attempt";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Child";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Progress";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "childId" TEXT NOT NULL,
    "ageGroup" TEXT NOT NULL DEFAULT '7-8',
    "themeName" TEXT NOT NULL DEFAULT 'Ocean',
    "soundOn" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Settings" ("ageGroup", "childId", "createdAt", "id", "soundOn", "themeName", "updatedAt") SELECT "ageGroup", "childId", "createdAt", "id", "soundOn", "themeName", "updatedAt" FROM "Settings";
DROP TABLE "Settings";
ALTER TABLE "new_Settings" RENAME TO "Settings";
CREATE UNIQUE INDEX "Settings_childId_key" ON "Settings"("childId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
