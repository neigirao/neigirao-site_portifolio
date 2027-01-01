-- Limits on the public contact form. NOT VALID: existing rows are not checked.
ALTER TABLE public.contact_messages
  ADD CONSTRAINT contact_messages_name_len
    CHECK (char_length(btrim(name)) BETWEEN 1 AND 200) NOT VALID,
  ADD CONSTRAINT contact_messages_email_format
    CHECK (char_length(email) <= 254 AND email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$') NOT VALID,
  ADD CONSTRAINT contact_messages_message_len
    CHECK (char_length(btrim(message)) BETWEEN 1 AND 5000) NOT VALID;
