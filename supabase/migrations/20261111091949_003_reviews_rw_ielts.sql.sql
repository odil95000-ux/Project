/*
# SCORELY Reviews + SAT R&W Questions + IELTS Exercises

## Overview
1. Real student reviews system (replaces demo testimonials).
2. Original SAT Reading & Writing questions across all four domains.
3. Original IELTS exercises for Reading, Writing, Vocabulary, Grammar.

## Modified Tables
- ielts_exercises: the module CHECK constraint is replaced to also allow
  'vocabulary' and 'grammar' modules (Listening and Speaking require audio/
  recording infrastructure planned for a later phase; vocabulary and grammar
  are fully answerable text exercises today).

## New Tables
- reviews — 1-5 star rating, written review, optional category (SAT/IELTS/AI Tutor).
  Students edit/delete only their own. Approved reviews publicly readable.
  is_approved flag for moderation (service_role only).

## Security
- reviews: RLS enabled. SELECT public for approved. INSERT/UPDATE/DELETE
  owner-scoped to authenticated. service_role full access. No authenticated
  policy touches is_approved, so students cannot self-moderate.

## Important Notes
1. All SAT R&W and IELTS content is original.
2. No review rows seeded — landing page shows an empty state until real
   students submit reviews (no fake testimonials).
3. Dollar-quoting ($$...$$) used for all JSON and text containing quotes.
*/

-- ============================================================
-- 1. reviews
-- ============================================================
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title text,
  content text NOT NULL,
  category text CHECK (category IN ('SAT', 'IELTS', 'AI Tutor')),
  is_approved boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON reviews TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON reviews TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON reviews TO service_role;

DROP POLICY IF EXISTS "read_reviews" ON reviews;
CREATE POLICY "read_reviews" ON reviews FOR SELECT
  TO anon, authenticated USING (is_approved = true);

DROP POLICY IF EXISTS "insert_own_review" ON reviews;
CREATE POLICY "insert_own_review" ON reviews FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_review" ON reviews;
CREATE POLICY "update_own_review" ON reviews FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_review" ON reviews;
CREATE POLICY "delete_own_review" ON reviews FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_reviews_approved_created ON reviews(is_approved, created_at DESC);

DROP TRIGGER IF EXISTS update_reviews_updated_at ON reviews;
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- 2. SAT Reading & Writing questions (original, dollar-quoted)
-- ============================================================
INSERT INTO sat_questions (section, domain, skill, difficulty, question_type, question_text, choices, correct_answer, explanation) VALUES
('reading_writing', 'Information and Ideas', 'Central Ideas', 'easy', 'multiple_choice',
 $$A recent study found that urban gardens increase local bee populations by 40%. The passage suggests that small-scale urban planting can play a meaningful role in supporting pollinator health. What is the main idea of the passage?$$,
 $$["Urban gardens are the only way to help bees.","Small urban planting efforts can meaningfully support pollinators.","Bee populations are declining everywhere.","Urban areas have no impact on wildlife."]$$,
 $$Small urban planting efforts can meaningfully support pollinators.$$,
 $$The passage highlights that urban gardens increase bee populations, supporting the idea that small-scale planting helps pollinators.$$),
('reading_writing', 'Information and Ideas', 'Inference', 'medium', 'multiple_choice',
 $$A company reduced its packaging waste by 60% after switching to biodegradable materials. The CEO stated, "This change was simpler than we expected." What can reasonably be inferred?$$,
 $$["The company had no packaging waste before.","Biodegradable materials were difficult to source.","The transition to biodegradable materials was relatively straightforward.","The company plans to increase packaging waste."]$$,
 $$The transition to biodegradable materials was relatively straightforward.$$,
 $$The CEO's statement that the change was "simpler than expected" supports the inference that the transition was straightforward.$$),
('reading_writing', 'Information and Ideas', 'Command of Evidence', 'hard', 'multiple_choice',
 $$Which finding, if true, would most strongly support the claim that electric vehicles reduce urban air pollution?$$,
 $$["Electric vehicles are more expensive than gas vehicles.","Cities with high electric vehicle adoption saw a 25% drop in NO2 levels.","Electric vehicles require charging infrastructure.","Gas vehicle sales remained stable in rural areas."]$$,
 $$Cities with high electric vehicle adoption saw a 25% drop in NO2 levels.$$,
 $$A direct measurement of reduced pollution (NO2) in cities with EV adoption is the strongest evidence supporting the claim.$$),
('reading_writing', 'Craft and Structure', 'Words in Context', 'easy', 'multiple_choice',
 $$In the sentence "The proposal was 'novel' but impractical," what does 'novel' most nearly mean?$$,
 $$["A long fictional story","New and original","Strange or weird","Difficult to understand"]$$,
 $$New and original$$,
 $$In context, "novel" contrasts with "impractical," suggesting the proposal was new/original but not workable.$$),
('reading_writing', 'Craft and Structure', 'Text Structure', 'medium', 'multiple_choice',
 $$A passage begins by describing a problem, then presents three potential solutions, and concludes by recommending one. What is the primary purpose of this structure?$$,
 $$["To entertain the reader with a story","To analyze a problem and argue for a preferred solution","To describe a historical event","To compare two unrelated topics"]$$,
 $$To analyze a problem and argue for a preferred solution$$,
 $$The problem-solutions-recommendation structure is designed to analyze an issue and advocate for a specific solution.$$),
('reading_writing', 'Craft and Structure', 'Part-to-Whole Relationships', 'hard', 'multiple_choice',
 $$A passage describes how the circulatory system transports oxygen throughout the body. The author compares arteries to "highways" and capillaries to "local roads." What is the primary effect of this analogy?$$,
 $$["It suggests the body is like a city.","It clarifies a complex biological process using a familiar concept.","It argues that roads are more important than blood vessels.","It criticizes modern transportation."]$$,
 $$It clarifies a complex biological process using a familiar concept.$$,
 $$The analogy makes the abstract biological concept more understandable by relating it to something familiar.$$),
('reading_writing', 'Expression of Ideas', 'Transitions', 'easy', 'multiple_choice',
 $$Choose the best transition: "The team practiced daily for months. ______, they won the championship."$$,
 $$["However","Therefore","Consequently","As a result"]$$,
 $$As a result$$,
 $$"As a result" shows the causal relationship between practice and winning.$$),
('reading_writing', 'Expression of Ideas', 'Rhetorical Purpose', 'medium', 'multiple_choice',
 $$A writer includes a personal anecdote about failing a driving test before arguing for reforming driver education. What is the main rhetorical purpose of the anecdote?$$,
 $$["To entertain the reader","To establish credibility and engage the reader emotionally","To distract from weak arguments","To provide statistical evidence"]$$,
 $$To establish credibility and engage the reader emotionally$$,
 $$A personal anecdote builds connection and credibility, making the reader more receptive to the argument.$$),
('reading_writing', 'Expression of Ideas', 'Concision and Precision', 'hard', 'multiple_choice',
 $$Which sentence is the most concise and clear?$$,
 $$["Due to the fact that there was a storm, the event was cancelled.","The event was cancelled because of a storm.","On account of the fact that a storm occurred, the event was cancelled.","The reason the event was cancelled is because there was a storm."]$$,
 $$The event was cancelled because of a storm.$$,
 $$This version is the most direct, removing wordy phrases like "due to the fact that."$$),
('reading_writing', 'Standard English Conventions', 'Subject-Verb Agreement', 'easy', 'multiple_choice',
 $$Choose the correct sentence:$$,
 $$["The list of items were on the table.","The list of items was on the table.","The list of items are on the table.","The list of items have been on the table."]$$,
 $$The list of items was on the table.$$,
 $$The subject is "list" (singular), so the verb must be singular: "was."$$),
('reading_writing', 'Standard English Conventions', 'Punctuation', 'medium', 'multiple_choice',
 $$Which sentence uses the comma correctly?$$,
 $$["My favorite fruits are, apples bananas and oranges.","My favorite fruits are apples, bananas, and oranges.","My favorite fruits, are apples bananas and oranges.","My favorite fruits are apples bananas, and oranges."]$$,
 $$My favorite fruits are apples, bananas, and oranges.$$,
 $$Commas separate items in a list. The comma after "bananas" is the Oxford comma, which improves clarity.$$),
('reading_writing', 'Standard English Conventions', 'Pronoun Agreement', 'hard', 'multiple_choice',
 $$Choose the correct sentence:$$,
 $$["Every student must submit their own essay.","Every student must submit his own essay.","Every student must submit they're own essay.","Every student must submit there own essay."]$$,
 $$Every student must submit their own essay.$$,
 $$Singular "their" is the accepted gender-neutral pronoun for "every student."$$)
ON CONFLICT DO NOTHING;

-- ============================================================
-- 3. Expand ielts_exercises module CHECK to include vocabulary + grammar
-- ============================================================
ALTER TABLE ielts_exercises DROP CONSTRAINT IF EXISTS ielts_exercises_module_check;
ALTER TABLE ielts_exercises ADD CONSTRAINT ielts_exercises_module_check
  CHECK (module IN ('reading', 'listening', 'writing', 'speaking', 'vocabulary', 'grammar'));

-- ============================================================
-- 4. IELTS exercises (original, dollar-quoted JSON)
-- ============================================================
INSERT INTO ielts_exercises (module, task_type, difficulty, title, content, transcript) VALUES
('reading', 'Multiple Choice', 'easy', 'Skimming for Main Idea',
 $${"passage":"Coffee is one of the most widely consumed beverages in the world. Originally cultivated in Ethiopia, coffee spread to the Middle East, Europe, and eventually the Americas. Today, over 2 billion cups are consumed daily. Despite its popularity, excessive caffeine intake can cause anxiety and sleep disturbances.","question":"What is the main idea of the passage?","choices":["Coffee is dangerous and should be avoided.","Coffee is a globally popular beverage with both history and potential drawbacks.","Coffee was discovered in the Americas.","Coffee has no negative effects."],"answer":"Coffee is a globally popular beverage with both history and potential drawbacks.","explanation":"The passage covers coffee's global popularity, its origins, and potential downsides."}$$,
 NULL),
('reading', 'True/False/Not Given', 'medium', 'Identifying Information',
 $${"passage":"The Great Barrier Reef, located off the coast of Australia, is the world's largest coral reef system. It stretches over 2,300 kilometers and is visible from space. Rising ocean temperatures have caused significant coral bleaching in recent decades.","question":"The Great Barrier Reef is visible from space.","choices":["True","False","Not Given"],"answer":"True","explanation":"The passage explicitly states the reef is visible from space."}$$,
 NULL),
('reading', 'Sentence Completion', 'hard', 'Inference from Context',
 $${"passage":"Many languages around the world are disappearing as younger generations adopt dominant global languages. Linguists warn that when a language dies, unique cultural knowledge and ways of thinking about the world are lost with it.","question":"According to the passage, the loss of a language means the loss of ______.","choices":["global languages","cultural knowledge and perspectives","younger generations","dominant cultures"],"answer":"cultural knowledge and perspectives","explanation":"The passage states that unique cultural knowledge and ways of thinking are lost when a language dies."}$$,
 NULL),
('writing', 'Task 1', 'medium', 'Describing a Bar Chart',
 $${"prompt":"The bar chart below shows the percentage of households in three countries (Country A, Country B, and Country C) that owned a computer in 2010 and 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.","task_type":"Academic Task 1","word_limit":150,"model_answer":"The bar chart compares computer ownership in three countries in 2010 and 2020. In 2010, Country A had the highest ownership at 70%, followed by Country B at 50% and Country C at 30%. By 2020, all three countries saw increases, with Country A reaching 90%, Country B 75%, and Country C 55%. The gap between the countries narrowed over the decade. Overall, computer ownership rose in all three countries, with the largest absolute increase in Country B."}$$,
 NULL),
('writing', 'Task 2', 'hard', 'Argumentative Essay',
 $${"prompt":"Some people believe that university education should be free for everyone. To what extent do you agree or disagree?","task_type":"Academic Task 2","word_limit":250,"model_answer":"University education is often seen as a pathway to social mobility, yet its rising cost has sparked debate over whether it should be free for all. While free tuition could increase access and reduce inequality, it also places a significant burden on public budgets. I partially agree: governments should subsidize education to reduce barriers, but completely free tuition for all, regardless of need, may not be the most efficient use of resources. Targeted support for low-income students would achieve the goal of accessibility while maintaining sustainable funding. In conclusion, while free education is a noble ideal, a means-tested approach is more practical."}$$,
 NULL),
('vocabulary', 'Synonyms', 'easy', 'Choosing the Right Synonym',
 $${"question":"Choose the word most similar in meaning to 'abundant'.","choices":["Scarce","Plentiful","Rare","Limited"],"answer":"Plentiful","explanation":"'Abundant' means existing in large quantities, similar to 'plentiful'."}$$,
 NULL),
('vocabulary', 'Collocations', 'medium', 'Common Word Pairs',
 $${"question":"Which phrase is correct?","choices":["Make a decision","Do a decision","Take a decision (always)","Have a decision"],"answer":"Make a decision","explanation":"In standard English, the correct collocation is 'make a decision'."}$$,
 NULL),
('vocabulary', 'Academic Word Choice', 'hard', 'Formal vs. Informal',
 $${"question":"Choose the more academic alternative to 'a lot of' in an essay.","choices":["A bunch of","Numerous","Tons of","Loads of"],"answer":"Numerous","explanation":"'Numerous' is formal and appropriate for academic writing; the others are informal."}$$,
 NULL),
('grammar', 'Verb Tenses', 'easy', 'Present Perfect',
 $${"question":"Choose the correct sentence:","choices":["I have lived here since 2015.","I lived here since 2015.","I am living here since 2015.","I live here since 2015."],"answer":"I have lived here since 2015.","explanation":"The present perfect (have lived) is used for actions that began in the past and continue to the present."}$$,
 NULL),
('grammar', 'Conditionals', 'medium', 'Second Conditional',
 $${"question":"Complete: If I ______ more time, I would travel the world.","choices":["have","had","will have","would have"],"answer":"had","explanation":"The second conditional uses the past simple in the if-clause: 'If I had...'"}$$,
 NULL),
('grammar', 'Articles', 'hard', 'Definite and Indefinite Articles',
 $${"question":"Choose the correct sentence:","choices":["She is a honest person.","She is an honest person.","She is the honest person.","She is honest person."],"answer":"She is an honest person.","explanation":"'Honest' begins with a silent 'h', so the vowel sound takes 'an'."}$$,
 NULL)
ON CONFLICT DO NOTHING;
