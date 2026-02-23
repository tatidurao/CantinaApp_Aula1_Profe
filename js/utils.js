function formatToday() {
  // Ensina: trabalhar com datas no JS
  const now = new Date();
  return now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long"
  });
}