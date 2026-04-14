import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Share2, Check } from 'lucide-react';

const SuccessModal = ({ event, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const shareLink = `${window.location.origin}/event/${event.id}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-sm p-8 shadow-2xl text-center">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check size={32} />
        </div>
        <h2 className="text-2xl font-black text-gray-800 mb-1">สร้างสำเร็จ! / Created!</h2>
        <p className="text-gray-500 text-sm mb-6">แชร์ลิงก์นี้ให้เพื่อนเพื่อเริ่มนัดหมาย<br/>Share this link with friends.</p>

        <div className="bg-gray-50 rounded-2xl p-6 mb-6 flex justify-center border-2 border-dashed border-gray-200">
           <QRCodeSVG value={shareLink} size={150} />
        </div>

        <div className="flex gap-2 mb-6">
          <div className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-xs text-gray-500 truncate text-left flex items-center">
            {shareLink}
          </div>
          <button 
            onClick={copyToClipboard}
            className="bg-primary text-white p-3 rounded-xl hover:scale-105 transition-transform"
          >
            {copied ? <Check size={20}/> : <Copy size={20} />}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={onClose}
            className="border-2 border-gray-100 text-gray-400 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors"
          >
            ปิด / Close
          </button>
          <button 
            onClick={() => window.open(`http://line.me/R/msg/text/?CommitCal: ${event.topic_name} - ${shareLink}`, '_blank')}
            className="bg-[#06C755] text-white py-3 rounded-xl font-bold shadow-lg shadow-green-100 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Share2 size={18}/> LINE
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
