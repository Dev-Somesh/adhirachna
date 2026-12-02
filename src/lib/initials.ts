// First letter of the first name plus first letter of the last name,
// e.g. "Anurag Pareek" -> "AP". Used instead of photos for team members.
export const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
};
