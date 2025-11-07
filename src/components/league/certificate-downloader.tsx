
'use client';

import { Button } from '@/components/ui/button';
import type { User } from '@/lib/types';

type CertificateDownloaderProps = {
  certificate: User['certificates'][0];
  userName: string;
};

export function CertificateDownloader({ certificate, userName }: CertificateDownloaderProps) {

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 800;
    const height = 600;
    canvas.width = width;
    canvas.height = height;

    // Background
    ctx.fillStyle = '#fdfbf7'; // Cream background
    ctx.fillRect(0, 0, width, height);
    
    // Borders
    ctx.strokeStyle = '#002855'; // Navy Blue
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, width - 10, height - 10);
    ctx.lineWidth = 2;
    ctx.strokeRect(15, 15, width - 30, height - 30);


    // --- Medal ---
    const medalY = 100;
    // Ribbon
    ctx.fillStyle = '#2979FF'; // Blue ribbon
    ctx.beginPath();
    ctx.moveTo(width / 2 - 30, 20);
    ctx.lineTo(width / 2 - 20, medalY - 10);
    ctx.lineTo(width / 2 + 20, medalY - 10);
    ctx.lineTo(width / 2 + 30, 20);
    ctx.closePath();
    ctx.fill();

    // Medal
    ctx.beginPath();
    ctx.arc(width / 2, medalY, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#D4AF37'; // Gold
    ctx.fill();
     ctx.beginPath();
    ctx.arc(width / 2, medalY, 25, 0, Math.PI * 2);
    ctx.fillStyle = '#CD7F32'; // Bronze
    ctx.fill();
    // Star
    ctx.fillStyle = '#FFD700';
    ctx.font = '30px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', width / 2, medalY + 2);


    // --- Text Content ---
    ctx.fillStyle = '#002855'; // Navy Blue text
    ctx.textAlign = 'center';

    ctx.font = 'bold 36px "PT Sans", sans-serif';
    ctx.fillText('CITIZEN CONTRIBUTION', width / 2, 180);
    ctx.font = 'bold 48px "PT Sans", sans-serif';
    ctx.fillText('CERTIFICATE', width / 2, 230);
    
    ctx.font = '20px "PT Sans", sans-serif';
    ctx.fillText('THIS CERTIFICATE IS PRESENTED TO', width / 2, 280);

    ctx.font = 'bold 52px "PT Sans", sans-serif';
    ctx.fillStyle = '#D4AF37'; // Gold for name
    ctx.fillText(userName, width / 2, 340);

    ctx.fillStyle = '#002855'; // Back to navy
    ctx.font = 'italic 22px "PT Sans", sans-serif';
    ctx.fillText(certificate.name, width / 2, 390);

    ctx.font = 'bold 24px "PT Sans", sans-serif';
    ctx.fillText('- INDIA INSIGHTS -', width / 2, 480);
    
    ctx.font = '18px "PT Sans", sans-serif';
    ctx.fillText('Founder, Siddharth', width / 2, 510);
    

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${userName.replace(/ /g, '_')}_${certificate.name.replace(/ /g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button variant="outline" size="sm" onClick={handleDownload}>
      Download
    </Button>
  );
}
