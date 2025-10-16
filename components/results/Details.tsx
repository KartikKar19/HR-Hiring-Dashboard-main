
import React from 'react';
import { Feedback, FeedbackCategory, Tip } from '../../types';
import Accordion, { AccordionItem, AccordionHeader, AccordionContent } from './Accordion';
import ScoreBadge from './ScoreBadge';

const CategoryHeader: React.FC<{ title: string; score: number }> = ({ title, score }) => (
    <div className="flex items-center gap-4 py-2 w-full">
        <p className="text-xl font-semibold flex-grow text-white">{title}</p>
        <ScoreBadge score={score} />
    </div>
);

const CategoryContent: React.FC<{ tips: Tip[] }> = ({ tips }) => (
    <div className="flex flex-col gap-4 w-full pt-2">
        {tips.map((tip, index) => (
            <div key={index} className={`p-4 rounded-lg border ${tip.type === 'good' ? 'bg-green-500/10 border-green-500/20' : 'bg-yellow-500/10 border-yellow-500/20'}`}>
                <div className="flex items-start gap-3">
                    {tip.type === 'good' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 text-green-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    ) : (
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 text-yellow-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
                    )}
                    <div>
                        <p className="font-semibold text-white">{tip.tip}</p>
                        <p className="text-gray-300 mt-1">{tip.explanation}</p>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

const Details: React.FC<{ feedback: Feedback }> = ({ feedback }) => {
    const categories: { id: string; title: string; data: FeedbackCategory }[] = [
        { id: 'tone-style', title: 'Tone & Style', data: feedback.toneAndStyle },
        { id: 'content', title: 'Content', data: feedback.content },
        { id: 'structure', title: 'Structure', data: feedback.structure },
        { id: 'skills', title: 'Skills', data: feedback.skills },
    ];

    return (
        <div className="w-full">
            <Accordion>
                {categories.map(({ id, title, data }) => (
                    <AccordionItem key={id} id={id}>
                        <AccordionHeader itemId={id}>
                            <CategoryHeader title={title} score={data.score} />
                        </AccordionHeader>
                        <AccordionContent itemId={id}>
                            <CategoryContent tips={data.tips} />
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
};

export default Details;
