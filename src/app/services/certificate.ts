import { Injectable } from '@angular/core';
import { StudentInfo, QuizResult } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class CertificateService {

  public renderCertificate(canvas: HTMLCanvasElement, student: StudentInfo, result: QuizResult): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Use 2x scaling for high DPI (1200 x 850 design dimension)
    const width = 1200;
    const height = 850;
    canvas.width = width * 2;
    canvas.height = height * 2;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';

    ctx.save();
    ctx.scale(2, 2);

    // 1. Background gradient (rich ivory parchment with soft radiance)
    const bgGradient = ctx.createRadialGradient(width / 2, height / 2, 80, width / 2, height / 2, 700);
    bgGradient.addColorStop(0, '#ffffff');
    bgGradient.addColorStop(0.7, '#fafbff');
    bgGradient.addColorStop(1, '#f1f5f9');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Decorative Border System (Ornate Gold & Navy/Indigo double border)
    const borderColor = result.achievement.includes('Gold')
      ? '#D97706'
      : result.achievement.includes('Silver')
      ? '#64748B'
      : result.achievement.includes('Bronze')
      ? '#B45309'
      : '#4F46E5';

    // Outer primary border
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#1E293B'; // Deep navy anchor
    ctx.strokeRect(30, 30, width - 60, height - 60);

    // Accent inner border with theme color
    ctx.lineWidth = 4;
    ctx.strokeStyle = borderColor;
    ctx.strokeRect(42, 42, width - 84, height - 84);

    // Thin inner hairline
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#CBD5E1';
    ctx.strokeRect(48, 48, width - 96, height - 96);

    // Corner decorative rosettes/squares
    const corners = [
      [30, 30],
      [width - 30, 30],
      [30, height - 30],
      [width - 30, height - 30]
    ];
    corners.forEach(([cx, cy]) => {
      ctx.fillStyle = borderColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // 3. Organization and Programme Header
    ctx.textAlign = 'center';

    // Organisation
    ctx.fillStyle = '#64748B';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '3px';
    ctx.fillText('PAGE SOLUTIONS LTD  ·  TECHSKILL INCLUSION INITIATIVE', width / 2, 95);

    // Programme Name
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 24px "Outfit", sans-serif';
    ctx.letterSpacing = '2px';
    ctx.fillText('YOUNG APP BUILDERS', width / 2, 130);

    // Certificate Title with dynamic badge color
    ctx.fillStyle = borderColor;
    ctx.font = '800 36px "Outfit", sans-serif';
    ctx.letterSpacing = '1px';
    ctx.fillText('HTML CHAMPIONS AWARD', width / 2, 178);

    // Subtitle
    ctx.fillStyle = '#475569';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '2px';
    ctx.fillText('OFFICIAL CERTIFICATE OF CODING ACHIEVEMENT', width / 2, 208);

    // Decorative divider line with diamond
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 240, 226);
    ctx.lineTo(width / 2 + 240, 226);
    ctx.stroke();

    ctx.fillStyle = borderColor;
    ctx.beginPath();
    ctx.arc(width / 2, 226, 6, 0, Math.PI * 2);
    ctx.fill();

    // 4. Recipient Presentation
    ctx.fillStyle = '#64748B';
    ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '0px';
    ctx.fillText('This certificate is proudly awarded to', width / 2, 275);

    // Student Full Name (Large, crisp, prominent)
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 40px "Outfit", sans-serif';
    ctx.fillText(student.fullName.toUpperCase(), width / 2, 332);

    // Underline beneath name
    const textWidth = ctx.measureText(student.fullName.toUpperCase()).width;
    const underlineW = Math.max(340, textWidth + 60);
    const gradLine = ctx.createLinearGradient(width / 2 - underlineW / 2, 0, width / 2 + underlineW / 2, 0);
    gradLine.addColorStop(0, 'rgba(217, 119, 6, 0)');
    gradLine.addColorStop(0.5, borderColor);
    gradLine.addColorStop(1, 'rgba(217, 119, 6, 0)');
    ctx.fillStyle = gradLine;
    ctx.fillRect(width / 2 - underlineW / 2, 345, underlineW, 3);

    // Student Metadata (Age, Class, Track)
    ctx.fillStyle = '#334155';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      `Age: ${student.age} Years   ·   Class: ${student.studentClass}   ·   Category: ${student.levelName}`,
      width / 2,
      378
    );

    // 5. Official Award Statement
    ctx.fillStyle = '#475569';
    ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('for successfully participating in the Young App Builders Introduction to Websites and HTML Challenge', width / 2, 420);
    ctx.fillText('and demonstrating outstanding dedication, problem-solving skills, and tech knowledge.', width / 2, 445);

    // 6. Visual Achievement Badge / Medallion Centerpiece
    const badgeY = 540;
    // Outer glow
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(width / 2, badgeY, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Medallion rim
    ctx.lineWidth = 4;
    ctx.strokeStyle = borderColor;
    ctx.beginPath();
    ctx.arc(width / 2, badgeY, 52, 0, Math.PI * 2);
    ctx.stroke();

    // Medallion inner circle
    const medGrad = ctx.createLinearGradient(width / 2 - 50, badgeY - 50, width / 2 + 50, badgeY + 50);
    if (result.achievement.includes('Gold')) {
      medGrad.addColorStop(0, '#F59E0B');
      medGrad.addColorStop(1, '#D97706');
    } else if (result.achievement.includes('Silver')) {
      medGrad.addColorStop(0, '#94A3B8');
      medGrad.addColorStop(1, '#64748B');
    } else if (result.achievement.includes('Bronze')) {
      medGrad.addColorStop(0, '#D97706');
      medGrad.addColorStop(1, '#92400E');
    } else {
      medGrad.addColorStop(0, '#6366F1');
      medGrad.addColorStop(1, '#4F46E5');
    }
    ctx.fillStyle = medGrad;
    ctx.beginPath();
    ctx.arc(width / 2, badgeY, 46, 0, Math.PI * 2);
    ctx.fill();

    // Code symbol in badge
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 24px "JetBrains Mono", monospace';
    ctx.fillText('</>', width / 2, badgeY + 8);

    // Achievement Title & Score under badge
    ctx.fillStyle = borderColor;
    ctx.font = '800 22px "Outfit", sans-serif';
    ctx.fillText(result.achievement.toUpperCase(), width / 2, 632);

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Score: ${result.correctCount} / ${result.totalQuestions}  (${result.percentage}%)`, width / 2, 658);

    // 7. Footer details (Signature, Date, ID & Security Seal)
    const footerY = 740;

    // Left Column: Date & Certificate ID
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B';
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ISSUE DATE', 90, footerY - 14);
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(result.dateCompleted, 90, footerY + 6);

    ctx.fillStyle = '#64748B';
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('CERTIFICATE ID', 90, footerY + 32);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(result.certificateId, 90, footerY + 50);

    // Right Column: Official Signature
    ctx.textAlign = 'right';
    // Draw signature line
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(width - 320, footerY + 6);
    ctx.lineTo(width - 90, footerY + 6);
    ctx.stroke();

    // Calligraphic style simulated signature
    ctx.fillStyle = '#1E3A8A';
    ctx.font = 'italic 700 20px "Outfit", cursive, sans-serif';
    ctx.fillText('Page Solutions Learning Board', width - 110, footerY - 2);

    ctx.fillStyle = '#64748B';
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('AUTHORISED SIGNATURE', width - 90, footerY + 24);
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#334155';
    ctx.fillText('Page Solutions Ltd · TechSkill Inclusion', width - 90, footerY + 42);

    // Bottom center security mark
    ctx.textAlign = 'center';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 10px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '1px';
    ctx.fillText('OFFICIAL DIGITAL CREDENTIAL · VALIDATED AT YOUNG APP BUILDERS NIGERIA', width / 2, 795);

    ctx.restore();
  }

  public downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string): void {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  public getCanvasBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob);
      }, 'image/png');
    });
  }
}
