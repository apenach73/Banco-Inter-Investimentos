import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface AnalysisStatusScreenProps {
  isOpen: boolean;
  onBack: () => void;
}

export const AnalysisStatusScreen: React.FC<AnalysisStatusScreenProps> = ({
  isOpen,
  onBack,
}) => {
  if (!isOpen) return null;

  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const formattedToday = `${day}/${month}/${year}`;

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col bg-white animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Status da análise do pedido"
    >
      {/* Top Bar with Circular Back Button */}
      <div className="px-5 pt-5 sm:px-8 sm:pt-7">
        <button
          type="button"
          onClick={onBack}
          aria-label="Voltar"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4F6F9] text-[#FF7A00] hover:bg-slate-200/80 active:scale-95 transition-all cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 stroke-[2.25]" />
        </button>
      </div>

      {/* Centered Illustration & Message Layout */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-14 text-center">
        {/* Woman Illustration cropped from reference asset */}
        <div className="relative overflow-hidden w-[225px] sm:w-[245px] aspect-[235/190] mb-7 select-none">
          <img
            src="/assets/aistudio/image_16b0d7e6.png"
            alt="Ilustração de análise de documentos"
            className="absolute max-w-none w-[172.77%] h-[284.74%] -left-[36.17%] -top-[60.53%] pointer-events-none select-none"
          />
        </div>

        <h2 className="text-[24px] sm:text-[26px] font-bold text-[#2D3139] tracking-tight">
          Em análise
        </h2>

        <p className="mt-3.5 max-w-[335px] text-[15px] sm:text-[16px] leading-[1.55] text-[#646B76] font-normal">
          Quase lá! Recebemos seus documentos e estamos analisando e auditando seu pedido. Fique ligado, em breve entraremos em contato pelo seu e-mail cadastrado!
        </p>

        <p className="mt-10 text-sm sm:text-[15px] font-bold tracking-wide text-[#FF7A00] uppercase">
          ATUALIZADO EM {formattedToday}
        </p>
      </div>
    </div>
  );
};
