-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "attempt" (
    "attempt_id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "question_id" UUID,
    "user_answer" TEXT,
    "is_correct" BOOLEAN,
    "score" DECIMAL(5,2),
    "answered_at" TIMESTAMP(6),
    "session_id" UUID,

    CONSTRAINT "attempt_pkey" PRIMARY KEY ("attempt_id")
);

-- CreateTable
CREATE TABLE "feedback" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "session_id" UUID,
    "rating" INTEGER,
    "comment" TEXT,
    "created_at" TIMESTAMP(6),

    CONSTRAINT "feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "interview_sessions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "interview_id" UUID,
    "session_type" VARCHAR(20),
    "started_at" TIMESTAMP(6),
    "ended_at" TIMESTAMP(6),
    "duration_sec" INTEGER,
    "status" VARCHAR(20),
    "overall_score" DECIMAL(5,2),

    CONSTRAINT "interview_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "interviews" (
    "interview_id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" INTEGER NOT NULL,
    "title" VARCHAR(100),
    "job_role" VARCHAR(100),
    "difficulty_level" VARCHAR(20),
    "status" VARCHAR DEFAULT 'created',
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "interviews_pkey" PRIMARY KEY ("interview_id")
);

-- CreateTable
CREATE TABLE "questions" (
    "question_id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "question_type" VARCHAR(20),
    "question_text" TEXT,
    "options" JSONB,
    "correct_answer" TEXT,
    "explanation" TEXT,
    "marks" INTEGER,
    "session_id" UUID,

    CONSTRAINT "questions_pkey" PRIMARY KEY ("question_id")
);

-- CreateTable
CREATE TABLE "userprogress" (
    "user_progress_id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" INTEGER NOT NULL,
    "total_interviews" INTEGER DEFAULT 0,
    "avg_score" DECIMAL(5,2),
    "strength" TEXT,
    "improvement_area" TEXT,
    "last_practice" TIMESTAMP(6),

    CONSTRAINT "userprogress_pkey" PRIMARY KEY ("user_progress_id")
);

-- CreateTable
CREATE TABLE "users" (
    "user_id" SERIAL NOT NULL,
    "name" VARCHAR(100),
    "password_hash" VARCHAR(255),
    "email" VARCHAR(100),
    "role" VARCHAR(20) DEFAULT 'USER',
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "last_login" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("user_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "unique_user_progress" ON "userprogress"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "attempt" ADD CONSTRAINT "attempt_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "questions"("question_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "attempt" ADD CONSTRAINT "fk_attempt_session" FOREIGN KEY ("session_id") REFERENCES "interview_sessions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "feedback" ADD CONSTRAINT "fk_feedback_session" FOREIGN KEY ("session_id") REFERENCES "interview_sessions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "interview_sessions" ADD CONSTRAINT "interview_sessions_interview_id_fkey" FOREIGN KEY ("interview_id") REFERENCES "interviews"("interview_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "interviews" ADD CONSTRAINT "interviews_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "questions" ADD CONSTRAINT "fk_questions_session" FOREIGN KEY ("session_id") REFERENCES "interview_sessions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "userprogress" ADD CONSTRAINT "userprogress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE NO ACTION ON UPDATE NO ACTION;
