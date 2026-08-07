import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineClose } from 'react-icons/ai';
import JoiningImage from '../assets/img/technologies-banner.jpg';
import InternshipApplicationForm from './InternshipApplicationForm';

const TraineeRegistrationForm: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className='relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8'>
      <div className="absolute inset-0 w-full h-full object-cover" style={{
        backgroundImage: `linear-gradient(rgba(24, 29, 56, 0.7), rgba(24, 29, 56, 0.7)), url(${JoiningImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      <div className="relative z-10 w-full max-w-4xl rounded-lg border border-slate-200 bg-white/95 p-5 shadow-[0_32px_120px_rgba(15,23,42,0.28)] backdrop-blur sm:p-8">
        <button
          type="button"
          aria-label="Close internship application page"
          onClick={() => navigate('/')}
          className="absolute right-4 top-4 rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
        >
          <AiOutlineClose size={24} color='red' />
        </button>
        <InternshipApplicationForm onSuccess={() => navigate('/')} />
      </div>
    </div>
  );
};

export default TraineeRegistrationForm;
