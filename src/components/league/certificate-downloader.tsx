'use client';

import { Button } from '@/components/ui/button';
import type { User } from '@/lib/types';

type CertificateDownloaderProps = {
  certificate: User['certificates'][0];
  userName: string;
};

export function CertificateDownloader({ certificate, userName }: CertificateDownloaderProps) {

  const handleDownload = async () => {
    const imageSrc = '/certificate-template.png';
    const image = await fetch(imageSrc);
    const imageBlob = await image.blob();
    const imageURL = URL.createObjectURL(imageBlob);

    const link = document.createElement('a');
    link.href = imageURL;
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
