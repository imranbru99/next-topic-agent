# Next Topic

Next Topic is a syllabus desk. A syllabus holds topics, and each topic has a due date. **NEXT_DUE** files the topic whose due date is the soonest date that is today or later. Dates before today are skipped. The filed topic is the one highlighted row on grid paper.

The install flag **dueEnabled** gates the write. When it is off, the job records the skip and does not change the filed topic.

Dates in the seed are offsets from the day the seed runs, using UTC calendar days.

On that seed:

- Fractions is due 2 days ago and is skipped.
- Essays is due 3 days ahead and is the filed topic.
- Graphs is due 10 days ahead and stays later.

The desk does not grade work, set homework, or write to families. There is no checkout, no file upload, no outbound email, and no live model.

Website: https://imrandev.bd

## Features

- **Syllabus.** A course, a room, a note, and an owner.
- **Topics.** A title, a due date, and a short detail on each row.
- **NEXT_DUE.** Files the soonest date that is today or later.
- **dueEnabled.** When off, the job does not rewrite the filed topic.
- **Highlighted row.** One row shows the filed topic on paper or night grid.
- **Lists and calendar.** Every topic, filed rows, skipped past dates, and a month grid of due dates.
- **CSV.** Topics, standings, and the filed name export together.
- **Office.** ADMIN, STAFF, and USER. Staff cannot edit roles or delete accounts. Journal, contact, pricing, audit log, and 
pm run jobs.

## Run

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Process the queue without the office button:

```bash
npm run jobs
```

Build:

```bash
npm run build
```

The database file is `prisma/dev.db`. Sessions are HS256 JWTs in an httpOnly cookie. Roles are ADMIN, STAFF, and USER. Staff cannot edit roles or delete users; those server actions refuse the request.

## Sample accounts

- admin@nexttopic.test / Admin12345!
- staff@nexttopic.test / Staff12345!
- user@nexttopic.test / User12345!

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
