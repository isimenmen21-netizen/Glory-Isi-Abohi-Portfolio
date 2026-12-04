import { site, allProjects } from '../data/site'

const MINT = [157, 245, 210]
const INK = [7, 13, 21]
const SLATE = [71, 85, 105]
const MUTED = [100, 116, 139]

export async function downloadCV() {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const M = 48
  const maxW = pageW - M * 2
  let y = 0

  // Header band
  doc.setFillColor(...INK)
  doc.rect(0, 0, pageW, 152, 'F')
  doc.setFillColor(...MINT)
  doc.rect(0, 0, 6, 152, 'F')

  doc.setTextColor(...MINT)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.text('PORTFOLIO / 2026', M, 42)

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(30)
  doc.text('GLORY ISI ABOHI', M, 80)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(12)
  doc.setTextColor(...MINT)
  doc.text('Product Designer  /  UI/UX Designer', M, 103)

  doc.setFontSize(8.5)
  doc.setTextColor(148, 163, 184)
  doc.text(`${site.email}   |   ${site.phone}   |   ${site.location}`, M, 126)
  doc.text(site.socials.linkedin, M, 139)

  y = 186

  const ensure = (space) => {
    if (y + space > pageH - 56) {
      doc.addPage()
      y = 64
    }
  }

  const heading = (label) => {
    ensure(46)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...MINT)
    doc.text(label.toUpperCase(), M, y)
    y += 8
    doc.setDrawColor(226, 232, 240)
    doc.setLineWidth(0.6)
    doc.line(M, y, pageW - M, y)
    y += 20
  }

  const paragraph = (text, { size = 9.5, color = SLATE, leading = 14, gap = 10 } = {}) => {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(size)
    doc.setTextColor(...color)
    const lines = doc.splitTextToSize(text, maxW)
    ensure(lines.length * leading + gap)
    doc.text(lines, M, y)
    y += lines.length * leading + gap
  }

  heading('Profile')
  paragraph(site.cv.summary)

  heading('Selected Work')
  allProjects.forEach((project) => {
    ensure(54)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.setTextColor(15, 23, 42)
    doc.text(project.title, M, y)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    doc.setTextColor(...MUTED)
    doc.text(`${project.type} · ${project.year}`, pageW - M, y, { align: 'right' })
    y += 13
    paragraph(project.description, { size: 8.8, leading: 12, gap: 9 })
  })

  heading('Skills')
  paragraph(site.cv.skills.join('  ·  '))
  paragraph(`Tools: ${site.cv.tools}`, { size: 9, color: MUTED, leading: 13 })

  heading('Education')
  paragraph(site.cv.education)

  // Footer on every page
  const pages = doc.getNumberOfPages()
  for (let i = 1; i <= pages; i += 1) {
    doc.setPage(i)
    doc.setDrawColor(226, 232, 240)
    doc.line(M, pageH - 42, pageW - M, pageH - 42)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7.5)
    doc.setTextColor(...MUTED)
    doc.text('Glory Isi Abohi — Product Designer & UI/UX Designer', M, pageH - 28)
    doc.text(`${i} / ${pages}`, pageW - M, pageH - 28, { align: 'right' })
  }

  doc.save('Glory-Isi-Abohi-CV.pdf')
}
