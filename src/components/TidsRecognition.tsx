import { useId } from 'react';
import { useLanguage } from '../LanguageContext';

const CODE = '96258890';
const PROGRAM_URL = 'https://www.iata.org/en/services/travel-agency-program/tids/';

const COPY = {
  ru: {
    status: 'Участник программы IATA TIDS',
    codeLabel: 'Цифровой код',
    description: 'Отраслевой идентификатор для работы с поставщиками туристических услуг',
    link: 'О программе IATA TIDS',
    newTab: 'Откроется в новой вкладке',
  },
  en: {
    status: 'IATA TIDS participant',
    codeLabel: 'Numeric Code',
    description: 'An industry identifier for working with travel service suppliers',
    link: 'About IATA TIDS',
    newTab: 'Opens in a new tab',
  },
};

interface TidsRecognitionProps {
  compact?: boolean;
}

const TidsRecognition = ({ compact = false }: TidsRecognitionProps) => {
  const { language } = useLanguage();
  const copy = COPY[language];
  const recognitionId = `tids-${useId()}`;
  const stampSize = compact ? 88 : 128;

  return (
    <aside
      data-iata-tids={CODE}
      aria-labelledby={`${recognitionId}-status`}
      className={`min-w-0 w-full flex rounded-2xl border border-[#DCE3EC] bg-white text-[#10243A] font-manrope ${compact ? 'max-w-[22rem] items-center gap-3 p-3' : 'max-w-3xl flex-col gap-5 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6'}`}
    >
      <img
        src="/credentials/iata-tids-stamp.png"
        alt="IATA TIDS"
        width={stampSize}
        height={stampSize}
        decoding="async"
        className={`aspect-square shrink-0 object-contain ${compact ? 'w-[88px] h-[88px]' : 'w-[128px] h-[128px]'}`}
      />
      <div className="min-w-0 flex-1">
        <p id={`${recognitionId}-status`} className={compact ? 'text-xs font-semibold leading-5' : 'text-base sm:text-lg font-semibold leading-snug'}>
          {copy.status}
        </p>
        <dl className={compact ? 'mt-1' : 'mt-3'}>
          <dt className={compact ? 'text-[10px] leading-4 text-[#526274]' : 'text-xs leading-5 text-[#526274]'}>{copy.codeLabel}</dt>
          <dd className={`font-manrope font-bold tabular-nums whitespace-nowrap tracking-[-0.02em] ${compact ? 'text-[28px] leading-8' : 'text-[32px] leading-10'}`}>
            {CODE}
          </dd>
        </dl>
        {!compact && <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#435367]">{copy.description}</p>}
        <a
          href={PROGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={`${recognitionId}-external`}
          className={`inline-flex items-center gap-1.5 rounded-sm text-[#005DAA] underline decoration-[#005DAA]/40 underline-offset-4 hover:text-[#003D73] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#005DAA] ${compact ? 'mt-2 text-[11px] leading-4' : 'mt-4 text-sm leading-5'}`}
        >
          {copy.link}<span aria-hidden="true">↗</span>
        </a>
        <span id={`${recognitionId}-external`} className="sr-only">{copy.newTab}</span>
      </div>
    </aside>
  );
};

export default TidsRecognition;
