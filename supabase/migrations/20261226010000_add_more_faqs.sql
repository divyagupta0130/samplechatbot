-- 10 more fictional FAQs for the Sahayak demo.
-- Safe to run again: questions already in the table are skipped.
insert into public.faq_entries (question, answer, is_published)
select v.question, v.answer, true
from (values
  ('Can I change my delivery address?', 'In this demo, you can change the address until the parcel is shipped.'),
  ('How do I cancel my order?', 'Pretend orders can be cancelled within 2 hours of being placed.'),
  ('What payment methods do you accept?', 'Our fictional shop accepts demo cards, demo UPI and cash on delivery.'),
  ('When will I get my refund?', 'Demo refunds reach you 5 to 7 working days after we receive the item.'),
  ('Is there a delivery charge?', 'Delivery is free on pretend orders above Rs 499, otherwise Rs 49.'),
  ('My item arrived damaged. What should I do?', 'Tell us within 48 hours and we will arrange a demo replacement.'),
  ('Do you offer gift wrapping?', 'Yes, gift wrapping costs Rs 30 per item in this demo shop.'),
  ('How do I use a discount code?', 'Enter a demo code such as SAHAYAK10 on the payment page.'),
  ('Do your products have a warranty?', 'Fictional electronics come with a 1-year demo warranty.'),
  ('How can I reset my password?', 'This demo has no real accounts, but a real shop would email you a reset link.')
) as v(question, answer)
where not exists (
  select 1 from public.faq_entries f where f.question = v.question
);
