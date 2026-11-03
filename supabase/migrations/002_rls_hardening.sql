-- Tighten anonymous insert policies with basic column constraints via check expressions.
-- Rate limiting remains application-layer; RLS cannot fully replace it.

drop policy if exists "Anyone can submit applications" on public.applications;
create policy "Anyone can submit applications"
  on public.applications for insert
  to anon, authenticated
  with check (
    char_length(full_name) between 2 and 120
    and char_length(email) between 5 and 254
    and char_length(introduction) between 20 and 5000
    and char_length(motivation) between 20 and 5000
    and status = 'new'
    and internal_notes is null
  );

drop policy if exists "Anyone can submit contact" on public.contact_submissions;
create policy "Anyone can submit contact"
  on public.contact_submissions for insert
  to anon, authenticated
  with check (
    char_length(name) between 2 and 120
    and char_length(email) between 5 and 254
    and char_length(subject) between 3 and 200
    and char_length(message) between 10 and 5000
    and status = 'new'
    and internal_notes is null
  );
