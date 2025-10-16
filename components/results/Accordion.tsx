
import React, { useState, createContext, useContext, ReactNode } from 'react';
import { cn } from '../../utils/utils';

interface AccordionContextType {
  openItemId: string | null;
  toggleItem: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

const useAccordion = () => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('useAccordion must be used within an Accordion provider');
  }
  return context;
};

const Accordion: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenItemId(prevId => (prevId === id ? null : id));
  };

  return (
    <AccordionContext.Provider value={{ openItemId, toggleItem }}>
      <div className="space-y-4">{children}</div>
    </AccordionContext.Provider>
  );
};

export const AccordionItem: React.FC<{ id: string; children: ReactNode }> = ({ id, children }) => {
  return <div className="bg-gray-800/50 border border-white/10 rounded-xl overflow-hidden">{children}</div>;
};

export const AccordionHeader: React.FC<{ itemId: string; children: ReactNode }> = ({ itemId, children }) => {
  const { openItemId, toggleItem } = useAccordion();
  const isOpen = openItemId === itemId;

  return (
    <button onClick={() => toggleItem(itemId)} className="w-full flex justify-between items-center p-4">
      {children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={cn('h-6 w-6 text-gray-400 transition-transform', isOpen ? 'rotate-180' : '')}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
};

export const AccordionContent: React.FC<{ itemId: string; children: ReactNode }> = ({ itemId, children }) => {
  const { openItemId } = useAccordion();
  const isOpen = openItemId === itemId;

  return (
    <div
      className={cn('overflow-hidden transition-all duration-300 ease-in-out', isOpen ? 'max-h-screen' : 'max-h-0')}
    >
      <div className="p-4 pt-0">{children}</div>
    </div>
  );
};

export default Accordion;
