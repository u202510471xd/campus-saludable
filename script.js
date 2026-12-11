const navButtons = document.querySelectorAll('.nav-btn');
const screens = document.querySelectorAll('.screen');
navButtons.forEach(button => button.addEventListener('click', () => {
  navButtons.forEach(item => item.classList.remove('active'));
  screens.forEach(screen => screen.classList.remove('active'));
  button.classList.add('active');
  document.getElementById(button.dataset.screen).classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}));

const studentMessage = document.getElementById('studentMessage');
document.querySelectorAll('.reserve-meal').forEach(button => button.addEventListener('click', () => {
  studentMessage.textContent = `Reserva simulada: ${button.dataset.meal}. Revisa el horario antes de confirmar.`;
}));
document.getElementById('showAllMeals').addEventListener('click', () => studentMessage.textContent = 'Mostrando las opciones saludables disponibles en el campus.');
const suggestions = [
  'Según tu presupuesto y horario, el bowl de pollo es una buena opción para hoy.',
  'Tienes yoga el viernes. Una comida ligera puede ajustarse a tu planificación.',
  'La pasta integral está dentro de tu presupuesto y aporta energía para tu entrenamiento.'
];
let suggestionIndex = 0;
document.getElementById('changeSuggestion').addEventListener('click', () => {
  suggestionIndex = (suggestionIndex + 1) % suggestions.length;
  document.getElementById('studentSuggestion').textContent = suggestions[suggestionIndex];
  studentMessage.textContent = 'Se mostró otra recomendación. Puedes elegir la que prefieras.';
});
document.getElementById('acceptSuggestion').addEventListener('click', () => studentMessage.textContent = 'Recomendación aceptada. Recuerda que puedes cambiar tu decisión cuando quieras.');

let selectedConsult = 'María Torres · Alimentación';
document.querySelectorAll('.classify-btn').forEach((button, index) => button.addEventListener('click', () => {
  const row = button.closest('tr');
  selectedConsult = `${row.cells[0].querySelector('b').textContent} · ${row.cells[1].textContent}`;
  document.getElementById('classificationText').textContent = selectedConsult;
  document.getElementById('professionalMessage').textContent = 'Consulta seleccionada para revisar la sugerencia de IA.';
}));
document.getElementById('confirmClass').addEventListener('click', () => {
  document.getElementById('professionalMessage').textContent = `Clasificación confirmada por el profesional: ${selectedConsult}.`;
});
document.getElementById('editClass').addEventListener('click', () => {
  const category = prompt('Corrige la categoría sugerida:', 'Nutrición');
  if (category && category.trim()) document.getElementById('professionalMessage').textContent = `Categoría corregida manualmente a: ${category}.`;
});
document.getElementById('filterConsults').addEventListener('click', () => document.getElementById('professionalMessage').textContent = 'Se muestran consultas pendientes y atendidas.');
document.querySelectorAll('.attendance-actions button').forEach(button => button.addEventListener('click', () => {
  const group = button.parentElement;
  group.querySelectorAll('button').forEach(item => item.classList.remove('selected'));
  button.classList.add('selected');
}));
const attendanceRows = document.getElementById('attendanceRows');
let previousAttendance = null;
document.getElementById('saveAttendance').addEventListener('click', () => {
  previousAttendance = [...attendanceRows.querySelectorAll('.attendance-actions')].map(group => group.querySelector('.selected')?.dataset.state || '');
  document.getElementById('attendanceMessage').textContent = 'Asistencia guardada correctamente. Puedes editar los registros.';
  document.getElementById('adminMessage').textContent = 'Se guardaron los cambios de asistencia.';
});
document.getElementById('verifyAttendance').addEventListener('click', () => {
  document.getElementById('adminMessage').textContent = 'Sugerencias verificadas. Revisa cada registro y confirma antes de guardar.';
});
document.getElementById('undoAttendance').addEventListener('click', () => {
  if (!previousAttendance) {
    document.getElementById('adminMessage').textContent = 'Todavía no hay cambios guardados para deshacer.';
    return;
  }
  [...attendanceRows.querySelectorAll('.attendance-actions')].forEach((group, index) => {
    group.querySelectorAll('button').forEach(button => button.classList.toggle('selected', button.dataset.state === previousAttendance[index]));
  });
  document.getElementById('adminMessage').textContent = 'Se restauró el último registro guardado.';
});
document.getElementById('exportBtn').addEventListener('click', () => document.getElementById('adminMessage').textContent = 'Reporte de asistencia preparado (simulación de prototipo).');
