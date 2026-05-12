-- CreateTable
CREATE TABLE "BankBranch" (
    "id" SERIAL NOT NULL,
    "bankName" TEXT NOT NULL,
    "ifscCode" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "address" TEXT,
    "contact" TEXT,

    CONSTRAINT "BankBranch_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BankBranch_ifscCode_key" ON "BankBranch"("ifscCode");
