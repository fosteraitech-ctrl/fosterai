import { useEffect } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import InternshipApplicationForm from './InternshipApplicationForm';

interface InternshipApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InternshipApplicationModal = ({ isOpen, onClose }: InternshipApplicationModalProps) => {
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center sm:p-6">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_120px_rgba(15,23,42,0.26)]">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-8">
          <div>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Internship application form</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
            aria-label="Close internship application form"
          >
            <AiOutlineClose size={20} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          <InternshipApplicationForm
            showHeading={false}
            onCancel={onClose}
            onSuccess={onClose}
          />
        </div>
      </div>
    </div>
  );
};

export default InternshipApplicationModal;
