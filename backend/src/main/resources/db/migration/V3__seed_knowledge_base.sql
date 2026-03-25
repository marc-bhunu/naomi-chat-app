WITH seed_data (category, question, response, keywords) AS (
    VALUES
        (
            'ADMISSIONS',
            'How do I apply to study at GSU?',
            'Download the official application form from the Gwanda State University website and submit it to admissions@gsu.ac.zw. Online application options may also be available.',
            'apply, application form, admissions, study at gsu'
        ),
        (
            'ADMISSIONS',
            'What are the entry requirements for undergraduate programmes?',
            'Applicants must have at least five O-Level passes including English and Mathematics plus two A-Level passes or equivalent qualifications.',
            'entry requirements, o level, a level, undergraduate'
        ),
        (
            'ADMISSIONS',
            'When are GSU intakes?',
            'GSU typically has March and August intakes. Confirm specific dates on the official website.',
            'intake, march intake, august intake'
        ),
        (
            'ADMISSIONS',
            'How much is the application fee?',
            'The non-refundable application fee is USD 15. Applicants should confirm updated fees on the official GSU website.',
            'application fee, usd 15, admissions'
        ),
        (
            'PROGRAMMES',
            'What programmes does GSU offer?',
            'GSU offers programmes in Mining Engineering, Metallurgy, Agriculture, Marketing, Accounting, Mathematics and Statistics among others.',
            'programmes, degrees, mining engineering, agriculture'
        ),
        (
            'PROGRAMMES',
            'Does GSU offer short courses?',
            'Yes, GSU provides short courses and professional development programmes. Visit the official website for details.',
            'short courses, professional courses'
        ),
        (
            'PROGRAMMES',
            'Does GSU offer postgraduate programmes?',
            'GSU offers selected postgraduate programmes depending on faculty availability.',
            'postgraduate, masters, further studies'
        ),
        (
            'FEES',
            'Where can I find the fees structure?',
            'The official fees structure is available on the GSU website under the Fees section.',
            'fees structure, tuition fees'
        ),
        (
            'FEES',
            'How do I pay my tuition fees?',
            'Students can pay through designated bank accounts such as CBZ or Agribank as published on the university website.',
            'pay fees, bank details, cbz, agribank'
        ),
        (
            'FEES',
            'Can I pay fees in installments?',
            'Fee payment arrangements may be available upon request through the Finance Office.',
            'installments, payment plan'
        ),
        (
            'ACADEMIC_CALENDAR',
            'When does the academic year start?',
            'The academic year usually begins with the March intake. Consult the academic calendar on the website for exact dates.',
            'academic year start, semester dates'
        ),
        (
            'ACADEMIC_CALENDAR',
            'Where can I download the academic calendar?',
            'The academic calendar is available as a PDF on the official GSU website.',
            'academic calendar pdf, semester schedule'
        ),
        (
            'LIBRARY_SERVICES',
            'What services does the GSU library provide?',
            'The library offers circulation services, e-resources access, research support, and past examination papers.',
            'library services, past exam papers, e resources'
        ),
        (
            'LIBRARY_SERVICES',
            'How do I access e-resources off campus?',
            'Students can use OpenAthens with their institutional credentials to access electronic resources remotely.',
            'openathens, off campus access, e resources'
        ),
        (
            'ICT_SUPPORT',
            'I cannot access the student portal. What should I do?',
            'Verify your credentials and internet connection. If the issue persists, contact ICT support.',
            'student portal, login issue, ict support'
        ),
        (
            'ICT_SUPPORT',
            'How do I reset my student email password?',
            'Contact the ICT department for password reset assistance.',
            'reset password, student email'
        ),
        (
            'GENERAL_ENQUIRES',
            'How can I contact Gwanda State University?',
            'You can call 08688009154 or email info@gsu.ac.zw for general enquiries.',
            'contact gsu, phone number, email'
        ),
        (
            'GENERAL_ENQUIRES',
            'Where is GSU located?',
            'Gwanda State University is located in Gwanda, Zimbabwe.',
            'location, address, gwanda'
        )
)
INSERT INTO knowledge_base (id, category, question, response, keywords, created_at, updated_at)
SELECT uuid_generate_v4(), seed.category, seed.question, seed.response, seed.keywords, NOW(), NOW()
FROM seed_data AS seed
WHERE NOT EXISTS (
    SELECT 1
    FROM knowledge_base AS existing
    WHERE existing.question = seed.question
);
