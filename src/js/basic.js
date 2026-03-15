export default function displaySpecial({ special = [] } = {}) {
  return special.map(({ id, name, icon, description = "Описание недоступно" }) => ({
    id,
    name,
    icon,
    description
  }));
}
