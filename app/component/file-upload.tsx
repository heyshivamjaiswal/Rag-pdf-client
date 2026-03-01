'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import AnimatedButton from './AnimatedButton';

export default function FileUploadPanel() {
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState<string | null>(null);

  const doUpload = async (file: File) => {
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files allowed');
      return;
    }

    const formData = new FormData();
    formData.append('pdf', file);

    try {
      setUploading(true);
      const res = await fetch('http://localhost:8000/upload/pdf', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error();

      setUploaded(file.name);
      toast.success('Document indexed');
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const openPicker = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/pdf';
    input.onchange = () => {
      if (input.files?.[0]) doUpload(input.files[0]);
    };
    input.click();
  };

  return (
    <div className="h-full bg-white/[0.02] backdrop-blur-sm p-10">
      <div className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-8">
        Document Source
      </div>

      {!uploaded ? (
        <>
          <div
            onClick={openPicker}
            className="border border-white/30 hover:border-white/70 hover:bg-white/[0.04] transition-all duration-300 min-h-[200px] flex items-center justify-center text-sm text-white/50 cursor-pointer mb-6"
          >
            {uploading ? 'Indexing document…' : 'Drop or Select PDF'}
          </div>

          <AnimatedButton
            onClick={openPicker}
            disabled={uploading}
            className="w-full"
          >
            {uploading ? 'Processing…' : 'Select PDF'}
          </AnimatedButton>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-white/30 p-5 text-sm text-white/80"
        >
          {uploaded}
        </motion.div>
      )}
    </div>
  );
}
