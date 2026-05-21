/*
  Warnings:

  - You are about to drop the column `content` on the `Story` table. All the data in the column will be lost.
  - Added the required column `before` to the `Story` table without a default value. This is not possible if the table is not empty.
  - Added the required column `change` to the `Story` table without a default value. This is not possible if the table is not empty.
  - Added the required column `duration` to the `Story` table without a default value. This is not possible if the table is not empty.
  - Added the required column `final` to the `Story` table without a default value. This is not possible if the table is not empty.
  - Added the required column `negative` to the `Story` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tags` to the `Story` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Story` table without a default value. This is not possible if the table is not empty.
  - Added the required column `why` to the `Story` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Story" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "tags" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "why" TEXT NOT NULL,
    "before" TEXT NOT NULL,
    "change" TEXT NOT NULL,
    "negative" TEXT NOT NULL,
    "final" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Story" ("createdAt", "id", "status") SELECT "createdAt", "id", "status" FROM "Story";
DROP TABLE "Story";
ALTER TABLE "new_Story" RENAME TO "Story";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
