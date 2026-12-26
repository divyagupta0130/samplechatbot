# Prompts used to build Sahayak

The prompts are in order, mostly as typed. Passwords, keys and database
connection details have been removed.

## 1. Getting started
1. Can you show the file directory path we are currently in
2. cd /Users/.../IIT AI course/SimpleChatbot
3. cd "/Users/.../IIT AI course/SimpleChatbot"

## 2. Building the website
4. You are helping a non-developer learner in a classroom. Set up a project named simplechatbot in this empty folder. Create a simple React + Vite website named Sahayak, a customer-support demo. Include a clean home page, a small chat-style interaction, three sample FAQ cards, a message input and a visible “demo data” label. Use fictional data only. Before changing files, explain the plan in plain English and list the commands you intend to run. Keep the project small. Do not add live AI calls, authentication or a database yet. Do not ask for or create any real credentials.
5. can you retry now from where you left?
6. what does this mean? Save a file while the site is running and the browser updates by itself.
7. npm run dev
8. stop your copy so I can run it myself
9. npm run dev

## 3. Adding the Supabase database
10. Prepare a Supabase database integration for simplechatbot. First create a migration file in the repository that defines a table named faq_entries with: id, question, answer, is_published and created_at. Enable Row Level Security. Add a policy that allows public visitors to read only rows where is_published is true; do not allow public insert, update or delete. Add three fictional FAQ rows. Do not create or use a service/secret key. Explain the SQL in plain language and tell me exactly how to apply it in the Supabase Dashboard SQL Editor. Do not change application code yet.
11. Can you apply it to Supabase?
12. Please create the table in Supabase and tell me what details you would need?
13. project name: simplechatbot
14. do it
15. apply the migration in supbase/migrations to my simplechatbot supabase project
16. the project is opened in browser. Now apply the migrations
17. *(Shared database connection details and password: removed)*
18. I have reset it. Thanks

## 4. Connecting the website to Supabase
19. *(Shared the Supabase publishable key: removed)*
20. npm run dev
21. start it
22. I see the website. But I don't know whether the data it loads is from database or sample faqs. Can you add a dynamic line under FAQs which reflect where it fetches data from?
23. remove the table name from website. Just say source Supabase or sample source

## 5. GitHub and Vercel
24. pls commit all the changes t my github repo
25. https://github.com/divyagupta0130/samplechatbot commit to this
26. I want to deploy this website using Vercel and so that the data is pulled from Supabase
27. How to redeploy?
28. This is done
29. Can you summarize in simple words what all we have done?

## 6. More data
30. Let's make some changes to this website. Can you add 10 more rows of synthetic data to the faq table in Supabase?
31. Pls push the ltest changes to git
32. When I go to supabase, I am unable to view the new added rows
33. apply the migration to the supbase
34. Done. Now how to redeploy the changes through Vercel?

## 7. Making it an AI chatbot
35. How can I make it an AI based chat bot?
36. Walk me thorugh the steps first instead of making any changes directly
37. I have a Qwen API key which we can be used
38. Since I am a non developer, can you explain me why the env variables are required to be added to Vercel?
39. I have added these variables in Vercel
40. yes, make the code changes
41. Let's set a limit of 4 messages
42. Create a PR for these changes which can be reviewed first
43. Let's directly merge to main

## 8. Fixing the deployment
44. The AI reply says "AI is unavailable", please check the error
45. Push these changes to my project in Git
46. For all the questions, it says AI is unavailable
47. yes, send the test question to both addresses
48. Qwen returned 404: {"detail":"Not Found"}
49. It works now, the AI is replying

## 9. Wrapping up
50. Can you create a file with all the prompts?
