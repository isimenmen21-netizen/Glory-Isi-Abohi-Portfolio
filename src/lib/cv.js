const RESUME_PATH = '/Glory-Isi-Abohi-Resume.pdf'
const RESUME_FILENAME = 'Glory-Isi-Abohi-Resume.pdf'

export async function downloadCV() {
  const link = document.createElement('a')
  link.href = RESUME_PATH
  link.download = RESUME_FILENAME
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  link.remove()
}
