import React from 'react';
import { Download, FileText, Music, FileSpreadsheet, Archive } from 'lucide-react';
import toast from 'react-hot-toast';

const FORMAT_ICONS = {
  PDF: FileText,
  FLAC: Music,
  XLSX: FileSpreadsheet,
  ZIP: Archive,
};

export default function DownloadButton({ product }) {
  const Icon = FORMAT_ICONS[product.format] || Download;

  const handleDownload = () => {
    if (product.downloadUrl) {
      const link = document.createElement('a');
      link.href = product.downloadUrl;
      link.setAttribute('download', `${product.title}.${product.format.toLowerCase()}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success(`Downloading ${product.title}`);
    } else {
      toast.error('Download link not configured.');
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="w-fit inline-flex items-center justify-center gap-1.5 px-3 py-1 border border-sage/20 text-xs font-bold
        bg-sage-bg text-sage hover:bg-sage hover:text-alabaster transition-all duration-200"
    >
      <Icon size={12} />
      Download {product.format}
      <span className="text-[10px] ml-0.5 opacity-70">({product.fileSize})</span>
    </button>
  );
}
