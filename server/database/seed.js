import dotenv from 'dotenv';dotenv.config();
import {pool} from '../src/config/db.js';
import courses from '../../src/data/courses.js';
import quizData from '../../src/data/quizData.js';
try {
 for (const course of courses) {
  await pool.execute('INSERT INTO courses(id,title,description,category,image,icon,color) VALUES(?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title),description=VALUES(description),category=VALUES(category),image=VALUES(image),icon=VALUES(icon),color=VALUES(color)',[course.id,course.title,course.description,course.category,course.image,course.icon,course.color]);
  for (let i=0;i<course.modules.length;i++) await pool.execute('INSERT INTO modules(course_id,title,module_order) VALUES(?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title)',[course.id,course.modules[i],i+1]);
  const questions=quizData[course.title]||[];
  for (let i=0;i<questions.length;i++) {
   const q=questions[i];
   if (!Array.isArray(q.options) || q.options.length < 2 || q.options.some(option => typeof option !== 'string')) {
    throw new Error(`Invalid quiz options for "${course.title}" question ${i + 1}.`);
   }
   if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
    throw new Error(`Invalid correct answer index for "${course.title}" question ${i + 1}.`);
   } await pool.execute('INSERT INTO quiz_questions(course_id,question,options_json,correct_option,explanation,question_order) VALUES(?,?,?,?,?,?) ON DUPLICATE KEY UPDATE question=VALUES(question),options_json=VALUES(options_json),correct_option=VALUES(correct_option),explanation=VALUES(explanation)',[course.id,q.question,JSON.stringify(q.options),q.answer,q.explanation||'',i+1]); }
 }
 console.log(`Seeded ${courses.length} courses, their modules and quiz questions.`);
} catch(error) { console.error(error);process.exitCode=1; } finally { await pool.end(); }
