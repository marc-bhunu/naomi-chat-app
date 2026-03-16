-- ================================
-- GSU Knowledge Base Seed Data
-- ================================

INSERT INTO knowledge_base
(id, category, question, response, keywords, created_at, updated_at)
VALUES
-- ================= ADMISSIONS =================

(gen_random_uuid(), 'ADMISSIONS',
 'How do I apply to study at GSU?',
 'Download the official application form from the Gwanda State University website and submit it to admissions@gsu.ac.zw. Online application options may also be available.',
 'apply, application form, admissions, study at gsu',
 NOW(), NOW()),

(gen_random_uuid(), 'ADMISSIONS',
 'What are the entry requirements for undergraduate programmes?',
 'Applicants must have at least five O-Level passes including English and Mathematics plus two A-Level passes or equivalent qualifications.',
 'entry requirements, o level, a level, undergraduate',
 NOW(), NOW()),

(gen_random_uuid(), 'ADMISSIONS',
 'When are GSU intakes?',
 'GSU typically has March and August intakes. Confirm specific dates on the official website.',
 'intake, march intake, august intake',
 NOW(), NOW()),

(gen_random_uuid(), 'ADMISSIONS',
 'How much is the application fee?',
 'The non-refundable application fee is USD 15. Applicants should confirm updated fees on the official GSU website.',
 'application fee, usd 15, admissions',
 NOW(), NOW()),

-- ================= PROGRAMMES =================

(gen_random_uuid(), 'PROGRAMMES',
 'What programmes does GSU offer?',
 'GSU offers programmes in Mining Engineering, Metallurgy, Agriculture, Marketing, Accounting, Mathematics and Statistics among others.',
 'programmes, degrees, mining engineering, agriculture',
 NOW(), NOW()),

(gen_random_uuid(), 'PROGRAMMES',
 'Does GSU offer short courses?',
 'Yes, GSU provides short courses and professional development programmes. Visit the official website for details.',
 'short courses, professional courses',
 NOW(), NOW()),

(gen_random_uuid(), 'PROGRAMMES',
 'Does GSU offer postgraduate programmes?',
 'GSU offers selected postgraduate programmes depending on faculty availability.',
 'postgraduate, masters, further studies',
 NOW(), NOW()),

-- ================= FEES =================

(gen_random_uuid(), 'FEES',
 'Where can I find the fees structure?',
 'The official fees structure is available on the GSU website under the Fees section.',
 'fees structure, tuition fees',
 NOW(), NOW()),

(gen_random_uuid(), 'FEES',
 'How do I pay my tuition fees?',
 'Students can pay through designated bank accounts such as CBZ or Agribank as published on the university website.',
 'pay fees, bank details, cbz, agribank',
 NOW(), NOW()),

(gen_random_uuid(), 'FEES',
 'Can I pay fees in installments?',
 'Fee payment arrangements may be available upon request through the Finance Office.',
 'installments, payment plan',
 NOW(), NOW()),

-- ================= ACADEMIC CALENDAR =================

(gen_random_uuid(), 'ACADEMIC_CALENDAR',
 'When does the academic year start?',
 'The academic year usually begins with the March intake. Consult the academic calendar on the website for exact dates.',
 'academic year start, semester dates',
 NOW(), NOW()),

(gen_random_uuid(), 'ACADEMIC_CALENDAR',
 'Where can I download the academic calendar?',
 'The academic calendar is available as a PDF on the official GSU website.',
 'academic calendar pdf, semester schedule',
 NOW(), NOW()),

-- ================= LIBRARY SERVICES =================

(gen_random_uuid(), 'LIBRARY_SERVICES',
 'What services does the GSU library provide?',
 'The library offers circulation services, e-resources access, research support, and past examination papers.',
 'library services, past exam papers, e resources',
 NOW(), NOW()),

(gen_random_uuid(), 'LIBRARY_SERVICES',
 'How do I access e-resources off campus?',
 'Students can use OpenAthens with their institutional credentials to access electronic resources remotely.',
 'openathens, off campus access, e resources',
 NOW(), NOW()),

-- ================= ICT SUPPORT =================

(gen_random_uuid(), 'ICT_SUPPORT',
 'I cannot access the student portal. What should I do?',
 'Verify your credentials and internet connection. If the issue persists, contact ICT support.',
 'student portal, login issue, ict support',
 NOW(), NOW()),

(gen_random_uuid(), 'ICT_SUPPORT',
 'How do I reset my student email password?',
 'Contact the ICT department for password reset assistance.',
 'reset password, student email',
 NOW(), NOW()),

-- ================= GENERAL ENQUIRIES =================

(gen_random_uuid(), 'GENERAL_ENQUIRES',
 'How can I contact Gwanda State University?',
 'You can call 08688009154 or email info@gsu.ac.zw for general enquiries.',
 'contact gsu, phone number, email',
 NOW(), NOW()),

(gen_random_uuid(), 'GENERAL_ENQUIRES',
 'Where is GSU located?',
 'Gwanda State University is located in Gwanda, Zimbabwe.',
 'location, address, gwanda',
 NOW(), NOW());


-- -- =========================================
-- -- CHAT SESSIONS
-- -- =========================================
--
-- INSERT INTO chat_sessions (id, session_id, created_at, updated_at)
-- VALUES
--     (gen_random_uuid(), 'SESSION-001', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-002', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-003', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-004', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-005', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-006', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-007', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-008', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-009', NOW(), NOW()),
--     (gen_random_uuid(), 'SESSION-010', NOW(), NOW());
--
--
-- -- =========================================
-- -- CHAT MESSAGES
-- -- =========================================
--
-- -- SESSION 001 (Admissions Inquiry)
-- INSERT INTO chat_messages (id, chat_session_id, sender, content, created_at, updated_at)
-- VALUES
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-001'),
--      'USER',
--      'How do I apply to GSU?',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-001'),
--      'BOT',
--      'You can download the application form from the GSU website and submit it to admissions@gsu.ac.zw.',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-001'),
--      'USER',
--      'When is the next intake?',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-001'),
--      'BOT',
--      'GSU usually has March and August intakes. Please confirm exact dates on the official website.',
--      NOW(), NOW());
--
--
-- -- SESSION 002 (Programmes Inquiry)
--
-- INSERT INTO chat_messages (id, chat_session_id, sender, content, created_at, updated_at)
-- VALUES
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-002'),
--      'USER',
--      'What programmes are offered at GSU?',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-002'),
--      'BOT',
--      'GSU offers programmes in Mining Engineering, Metallurgy, Agriculture, Marketing, Accounting and more.',
--      NOW(), NOW());
--
--
-- -- SESSION 003 (Fees Inquiry)
--
-- INSERT INTO chat_messages (id, chat_session_id, sender, content, created_at, updated_at)
-- VALUES
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-003'),
--      'USER',
--      'Where can I find the fees structure?',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-003'),
--      'BOT',
--      'The official fees structure is available on the GSU website under the Fees section.',
--      NOW(), NOW());
--
--
-- -- SESSION 004 (Library Inquiry)
--
-- INSERT INTO chat_messages (id, chat_session_id, sender, content, created_at, updated_at)
-- VALUES
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-004'),
--      'USER',
--      'How do I access library e-resources?',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-004'),
--      'BOT',
--      'You can access electronic resources using OpenAthens with your institutional credentials.',
--      NOW(), NOW());
--
--
-- -- SESSION 005 (ICT Support)
--
-- INSERT INTO chat_messages (id, chat_session_id, sender, content, created_at, updated_at)
-- VALUES
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-005'),
--      'USER',
--      'I cannot log into the student portal.',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-005'),
--      'BOT',
--      'Please verify your login credentials and contact ICT support if the issue persists.',
--      NOW(), NOW());
--
--
-- -- SESSION 006 (General Enquiry)
--
-- INSERT INTO chat_messages (id, chat_session_id, sender, content, created_at, updated_at)
-- VALUES
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-006'),
--      'USER',
--      'What is the contact number for GSU?',
--      NOW(), NOW()),
--
--     (gen_random_uuid(),
--      (SELECT id FROM chat_sessions WHERE session_id = 'SESSION-006'),
--      'BOT',
--      'You can contact GSU at 08688009154 or email info@gsu.ac.zw.',
--      NOW(), NOW());