import { Pool } from 'pg';

const pool = new Pool({
  connectionString: "<>"
})

async function initDb() {
  try {
    await pool.query(`
  create table if not exists users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at timestamp default now()
  );
  
  create table if not exists questions (
    id SERIAL PRIMARY KEY,
    title text NOT NULL,
    description text,
    type varchar(20) NOT NULL check (type IN ('text', 'number', 'date', 'select')),
    options TEXT[],
    active boolean default true,
    created_at timestamp default now()
  );
  
  create table if not exists responses (
     id SERIAL PRIMARY KEY,
     user_id INT NOT NULL references users(id) on delete CASCADE,
     question_id INT NOT NULL references questions(id) on delete CASCADE,
     answer_text text,
     attempt_id uuid NOT NULL,
     created_at timestamp default now()
  );

  create index if not exists idx_response_attempt_id on responses(attempt_id);
  `);

    console.log("Database Init");
  }
  catch (err) {
    console.error(err);
  }
  finally {
    await pool.end();
  }
}
initDb();

/* 




*/