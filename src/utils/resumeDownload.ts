export function downloadResume(): void {
  const link = document.createElement('a');
  link.href = '/Dinesh_P_Resume.pdf';
  link.download = 'Dinesh_P_Resume.pdf';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
