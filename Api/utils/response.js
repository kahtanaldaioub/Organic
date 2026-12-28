export const normalize = (value) => {
  if (!value) return value;
  if (Array.isArray(value)) return value.map(normalize);
  const plain = typeof value.toJSON === "function" ? value.toJSON() : { ...value };
  if (plain.id != null) plain._id = plain.id;

  for (const [key, nested] of Object.entries(plain)) {
    if (nested && typeof nested === "object") plain[key] = normalize(nested);
  }
  return plain;
};

export const publicUser = (user) => {
  const plain = normalize(user);
  if (!plain) return plain;
  const { password, ...safeUser } = plain;
  return safeUser;
};
