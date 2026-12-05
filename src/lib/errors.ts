export function errorNote(code?: string) {
  switch (code) {
    case "confirm":
      return "Tick the confirm box before removing that record.";
    case "self":
      return "You cannot delete the account you are signed in with.";
    case "last-admin":
      return "Keep at least one active admin.";
    case "description":
      return "Describe the role in a full sentence.";
    case "email":
      return "Enter a valid support email.";
    case "fields":
      return "Fill the required fields before saving.";
    case "syllabus":
      return "Choose a syllabus that is still on the desk.";
    default:
      return "";
  }
}
