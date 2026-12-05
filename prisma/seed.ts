import bcrypt from "bcryptjs";
import { addUtcDays, dayOffset, startOfUtcDay } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { noteHeld } from "../src/lib/guard";
import { processDueJobs } from "../src/lib/jobs";
import { describeFiling, FILED_EXAMPLE, selectNextDue, splitTopics } from "../src/lib/next-due";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.syllabus.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = await Promise.all(PERMISSIONS.map((item) => prisma.permission.create({ data: item })));
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Next Topic install, including role permissions, account deletion, and the dueEnabled flag.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Desk office. Edit syllabi, run NEXT_DUE, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal grid. Keep a syllabus, set due dates, and read the filed next topic.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffRow = await prisma.role.findUnique({
    where: { name: "STAFF" },
    include: { permissions: { include: { permission: true } } },
  });
  const staffKeys = new Set(staffRow?.permissions.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not hold users.delete or roles.write.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@nexttopic.test",
      passwordHash: adminHash,
      name: "Mira Quill",
      phone: "01225 440 210",
      address: "14 Grid Lane, Bath",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@nexttopic.test",
      passwordHash: staffHash,
      name: "Owen Briggs",
      phone: "01225 440 214",
      address: "3 Room Court, Bath",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@nexttopic.test",
      passwordHash: userHash,
      name: "Lila Chen",
      phone: "01225 440 218",
      address: "22 Paper Row, Bath",
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Next Topic" },
      { key: "supportEmail", value: "hello@nexttopic.test" },
      { key: "deskName", value: "Grid desk" },
      { key: "dueEnabled", value: "true" },
    ],
  });

  const today = startOfUtcDay(new Date());
  const fractionsDue = addUtcDays(today, -2);
  const essaysDue = addUtcDays(today, 3);
  const graphsDue = addUtcDays(today, 10);
  const note = "Year 8 spring list. The desk files the soonest date that is still today or later.";
  const details = [
    "Share a bar into equal parts and name the shaded piece.",
    "One page on the class novel, handed in at the start of the lesson.",
    "Plot the six points from the weather table and join them.",
  ];
  if (noteHeld(note) || details.some((detail) => noteHeld(detail))) {
    throw new Error("Seed notes must stay ordinary.");
  }

  const probe = selectNextDue(
    [
      { title: "Fractions", dueOn: fractionsDue },
      { title: "Essays", dueOn: essaysDue },
      { title: "Graphs", dueOn: graphsDue },
    ],
    today,
  );
  if (probe?.title !== FILED_EXAMPLE) {
    throw new Error("Essays must be the soonest date on or after today.");
  }
  const withToday = selectNextDue(
    [
      { title: "Fractions", dueOn: fractionsDue },
      { title: "Essays", dueOn: essaysDue },
      { title: "Today work", dueOn: today },
    ],
    today,
  );
  if (withToday?.title !== "Today work") {
    throw new Error("A due date of today must be filed ahead of a later date.");
  }

  const syllabus = await prisma.syllabus.create({
    data: {
      ownerId: member.id,
      enteredById: admin.id,
      title: "Spring studies",
      course: "Year 8",
      room: "Room 4",
      note,
      filedTopic: "",
    },
  });
  await prisma.topic.createMany({
    data: [
      { syllabusId: syllabus.id, title: "Fractions", dueOn: fractionsDue, detail: details[0] },
      { syllabusId: syllabus.id, title: "Essays", dueOn: essaysDue, detail: details[1] },
      { syllabusId: syllabus.id, title: "Graphs", dueOn: graphsDue, detail: details[2] },
    ],
  });

  await prisma.job.create({
    data: {
      type: "NEXT_DUE",
      payload: JSON.stringify({ syllabusId: syllabus.id }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await processDueJobs();

  const filed = await prisma.syllabus.findUnique({ where: { id: syllabus.id }, include: { topics: true, owner: true } });
  if (!filed) throw new Error("Spring studies is missing after NEXT_DUE.");
  const parts = splitTopics(filed.topics, today);
  if (parts.filed?.title !== "Essays") throw new Error("The selector did not choose Essays.");
  if (parts.skipped.map((topic) => topic.title).join(",") !== "Fractions") {
    throw new Error("Fractions must be the skipped topic.");
  }
  if (parts.later.map((topic) => topic.title).join(",") !== "Graphs") {
    throw new Error("Graphs must stay later.");
  }
  const byTitle = new Map(filed.topics.map((topic) => [topic.title, topic]));
  if (dayOffset(byTitle.get("Fractions")!.dueOn, today) !== -2) throw new Error("Fractions must be due 2 days ago.");
  if (dayOffset(byTitle.get("Essays")!.dueOn, today) !== 3) throw new Error("Essays must be due 3 days ahead.");
  if (dayOffset(byTitle.get("Graphs")!.dueOn, today) !== 10) throw new Error("Graphs must be due 10 days ahead.");
  if (filed.filedTopic !== "Essays") throw new Error("Filed topic must be Essays.");

  const expected = describeFiling({
    email: filed.owner.email,
    title: filed.title,
    skipped: ["Fractions"],
    filed: "Essays",
    later: ["Graphs"],
    enabled: true,
  });
  const job = await prisma.job.findFirst({
    where: { type: "NEXT_DUE", status: "completed", payload: { contains: syllabus.id } },
  });
  if (!job || job.result !== expected) {
    throw new Error(`NEXT_DUE result was ${job?.result || "missing"}; expected ${expected}`);
  }
  const notice = await prisma.notification.findFirst({ where: { userId: member.id, body: { contains: "Essays" } } });
  if (!notice) throw new Error("Lila should have a notice that Essays was filed.");

  await prisma.blogPost.create({
    data: {
      slug: "the-row-that-stays-highlighted",
      title: "The row that stays highlighted",
      excerpt: "Next Topic uses grid paper and paints one row: the topic NEXT_DUE just filed.",
      authorName: "Mira Quill",
      published: true,
      content: article([
        "A syllabus can hold a dozen topics. Most of them are context. The desk’s job is to point at one.",
        "The page is graph paper, pale in the day and dark at night. Ordinary rows keep the paper colour. The filed topic is a yellow band, the same yellow as a highlighter, with dark ink so it can be read in either theme.",
        "That band is not a grade and not a reminder sent to a family. It is the name NEXT_DUE wrote. If the job has not run, no row is yellow.",
        "On the seeded Year 8 grid the yellow name is Essays. Fractions remains visible because the date has passed. Graphs remains visible because it is later. Only Essays is filed.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "why-fractions-is-skipped",
      title: "Why Fractions is skipped",
      excerpt: "A due date before today stays on the syllabus and is left out of the filing.",
      authorName: "Mira Quill",
      published: true,
      content: article([
        "Fractions is due two days before the seed run. The topic is real. The date is real. NEXT_DUE does not file it.",
        "The rule is narrow. Dates before today are skipped. Dates that are today, or any day after today, stay in the running. The soonest of those dates wins.",
        "Essays is three days ahead, which is sooner than Graphs at ten days ahead. Essays is filed. If someone later adds a topic due today, that topic would be filed instead, because today is allowed and it is sooner than three days ahead.",
        "Skipping is not deleting. Fractions stays on the grid so a teacher can see that the date has passed. The standing column says Skipped. The row is not yellow.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "a-syllabus-is-not-a-gradebook",
      title: "A syllabus is not a gradebook",
      excerpt: "Next Topic stores names and due dates. It does not score the work.",
      authorName: "Owen Briggs",
      published: true,
      content: article([
        "People sometimes want a desk to mark the essay, check the fractions, or write home. This one will not.",
        "You type a topic and a calendar day. NEXT_DUE reads the days and writes one name. The meaning of that name stays with the person who wrote the list.",
        "dueEnabled is the office switch. When it is off, the job still runs, records that it skipped the write, and leaves the filed topic alone. Use that when a term is frozen and the yellow row should not move.",
        "Staff can queue and run jobs. Staff cannot edit role permissions and cannot delete accounts. Those refusals happen in the server actions.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "room-names-on-the-grid",
      title: "Room names on the grid",
      excerpt: "A room is a label on the syllabus, not a timetable.",
      authorName: "Owen Briggs",
      published: false,
      content: article([
        "Spring studies sits in Room 4 because that is what the owner typed. The room does not change which topic is filed.",
        "This note is a draft. It stays off the public journal until someone in the office publishes it.",
      ]),
    },
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Lila Chen",
        role: "Year 8",
        quote: "I stopped guessing which sheet was next. The yellow row is Essays, and Fractions stays on the paper because the date has passed.",
        sortOrder: 1,
        published: true,
      },
      {
        name: "Owen Briggs",
        role: "Room clerk",
        quote: "The office can turn dueEnabled off when a term is frozen. NEXT_DUE then leaves the filed name alone.",
        sortOrder: 2,
        published: true,
      },
      {
        name: "Mira Quill",
        role: "Desk lead",
        quote: "I read the grid the way I read a register: one highlighted row, and everything else is context.",
        sortOrder: 3,
        published: true,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Single grid",
        price: "£0",
        period: "month",
        description: "One person, one syllabus, and NEXT_DUE whenever you run it.",
        features: "Your own topics and due dates|A highlighted filed row|CSV of your grid",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "Room grid",
        price: "£12",
        period: "month",
        description: "A class set of syllabi for one room. There is no card form on this site.",
        features: "Up to 30 syllabi|Staff can file the next topic|Shared month grid",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "School office",
        price: "£40",
        period: "month",
        description: "The office queue, the audit, and the dueEnabled flag. Ask the desk. Do not look for a checkout.",
        features: "Job button and npm run jobs|Role list that staff cannot edit|Audit of every filing",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.create({
    data: {
      name: "Grid mark",
      path: "/grid-mark.svg",
      mime: "image/svg+xml",
      note: "Three-by-three grid with the middle row filled. Used beside the product name.",
    },
  });

  await prisma.contactMessage.create({
    data: {
      name: "Priya Sen",
      email: "priya.sen@example.com",
      subject: "Room 4 grid",
      message: "Please confirm that the yellow row is the next topic and that Fractions stays visible after its date.",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed.complete",
      entity: "Syllabus",
      entityId: syllabus.id,
      detail: "Seeded Spring studies. Filed topic: Essays. Fractions skipped. Graphs later.",
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error instanceof Error ? error.message : error);
    await prisma.$disconnect();
    process.exit(1);
  });
