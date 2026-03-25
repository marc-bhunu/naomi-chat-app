CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS chat_sessions (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id varchar(255) NOT NULL UNIQUE,
    created_at timestamp(6) NOT NULL,
    updated_at timestamp(6) NOT NULL
);

CREATE TABLE IF NOT EXISTS knowledge_base (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    category varchar(255) NOT NULL,
    question varchar(255) NOT NULL,
    response text NOT NULL,
    keywords text NOT NULL,
    created_at timestamp(6) NOT NULL,
    updated_at timestamp(6) NOT NULL
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    chat_session_id uuid NOT NULL,
    sender varchar(255) NOT NULL,
    content varchar(3000) NOT NULL,
    created_at timestamp(6) NOT NULL,
    updated_at timestamp(6) NOT NULL,
    CONSTRAINT fk_chat_messages_chat_session
        FOREIGN KEY (chat_session_id) REFERENCES chat_sessions (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_chat_session_id_created_at
    ON chat_messages (chat_session_id, created_at);

DO $$
BEGIN
    ALTER TABLE knowledge_base
        ADD CONSTRAINT chk_knowledge_base_category
        CHECK (category IN (
            'ADMISSIONS',
            'PROGRAMMES',
            'FEES',
            'ACADEMIC_CALENDAR',
            'LIBRARY_SERVICES',
            'ICT_SUPPORT',
            'GENERAL_ENQUIRES'
        ));
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
    ALTER TABLE chat_messages
        ADD CONSTRAINT chk_chat_messages_sender
        CHECK (sender IN ('USER', 'BOT'));
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;
