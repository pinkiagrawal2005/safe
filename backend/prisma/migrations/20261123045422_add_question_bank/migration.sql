-- AlterTable
ALTER TABLE "interviews" ADD COLUMN     "question_types" JSONB;

-- AlterTable
ALTER TABLE "questions" ADD COLUMN     "bank_question_id" UUID,
ADD COLUMN     "difficulty_level" VARCHAR(20),
ADD COLUMN     "topic" TEXT;

-- CreateTable
CREATE TABLE "question_bank" (
    "bank_question_id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "question_type" VARCHAR(20),
    "question_text" TEXT,
    "options" JSONB,
    "correct_answer" TEXT,
    "explanation" TEXT,
    "marks" INTEGER,
    "difficulty_level" VARCHAR(20),
    "topic" TEXT,
    "source_type" VARCHAR(20) NOT NULL DEFAULT 'CURATED',
    "is_verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "question_bank_pkey" PRIMARY KEY ("bank_question_id")
);

-- CreateIndex
CREATE INDEX "question_bank_question_type_difficulty_level_idx" ON "question_bank"("question_type", "difficulty_level");

-- CreateIndex
CREATE INDEX "question_bank_topic_idx" ON "question_bank"("topic");

-- AddForeignKey
ALTER TABLE "questions" ADD CONSTRAINT "questions_bank_question_id_fkey" FOREIGN KEY ("bank_question_id") REFERENCES "question_bank"("bank_question_id") ON DELETE SET NULL ON UPDATE CASCADE;
