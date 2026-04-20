import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const surveys = pgTable('surveys', {
  id: serial().primaryKey(),
  title: text().notNull(),
  description: text(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const surveyQuestions = pgTable('survey_questions', {
  id: serial().primaryKey(),
  surveyId: integer('survey_id')
    .notNull()
    .references(() => surveys.id),
  questionText: text('question_text').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const surveyResponses = pgTable('survey_responses', {
  id: serial().primaryKey(),
  surveyId: integer('survey_id')
    .notNull()
    .references(() => surveys.id),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id),
  createdAt: timestamp('created_at').defaultNow(),
})

export const surveyQuestionResponses = pgTable('survey_question_responses', {
  id: serial().primaryKey(),
  surveyResponseId: integer('survey_response_id')
    .notNull()
    .references(() => surveyResponses.id),
  surveyQuestionId: integer('survey_question_id')
    .notNull()
    .references(() => surveyQuestions.id),
  rating: integer().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})
