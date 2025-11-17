export function hasRole(user, role: string) {
  if (!user) return false;
  return user.roles?.includes(role);
}
