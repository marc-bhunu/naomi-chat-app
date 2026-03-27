CREATE TABLE IF NOT EXISTS _user(
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    first_name varchar(255) NOT NULL,
    last_name  varchar(255) NOT NULL,
    email varchar(255) NOT NULL UNIQUE,
    password varchar(255) NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT false,
    verification_code varchar(255),
    verification_code_expiry_date timestamp(6),
    reset_token uuid,
    reset_token_expiry_date timestamp(6),
    role varchar(255) NOT NULL
);


CREATE TABLE IF NOT EXISTS refresh_tokens(
   refresh_token_id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
   user_id uuid NOT NULL,
   token text NOT NULL,
   expiry_date timestamp(6) NOT NULL,
   revoked BOOLEAN NOT NULL DEFAULT false,
   CONSTRAINT fk_refresh_tokens__user
       FOREIGN KEY (user_id) REFERENCES _user(id)
);
