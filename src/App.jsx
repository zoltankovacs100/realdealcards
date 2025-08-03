import { useState, useEffect, useRef } from 'react';
import Card from './components/Card';
import cardTexts from './assets/cardTexts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useMemo } from 'react';
import { LayoutGroup, motion } from 'framer-motion';


const generateCards = () => {
  return cardTexts.map((card, index) => ({
    id: index,
    text: card.text,
    category: card.category,
    flipped: false,
    selectionStage: 'none',
  }));
};


const stageRank = { red: 0, blue: 1, green: 2, none: 3 };


function App() {
  const pageRef = useRef();
  const [selectionComplete, setSelectionComplete] = useState(false);
  const [cards, setCards] = useState(generateCards());
  const [showCategories, setShowCategories] = useState(false);

  const greenCount = cards.filter((c) =>
    ['green', 'blue', 'red'].includes(c.selectionStage)
  ).length;
  const blueCount = cards.filter((c) =>
    ['blue', 'red'].includes(c.selectionStage)
  ).length;
  const redCount = cards.filter((c) => c.selectionStage === 'red').length;

  const allSelected = greenCount === 10 && blueCount === 5 && redCount === 1;

  const displayedCards = useMemo(() => {
    
    if (greenCount < 10) return cards;

    return [...cards].sort(
      (a, b) => stageRank[a.selectionStage] - stageRank[b.selectionStage]
    );
  }, [cards, greenCount]);

  useEffect(() => {
    if (allSelected) {
      setSelectionComplete(true);
    }
  }, [allSelected]);

  const handleCardClick = (id) => {
    setCards((prevCards) => {
      const clickedCard = prevCards.find((card) => card.id === id);
      if (!clickedCard) return prevCards;

      if (clickedCard.selectionStage === 'red') {
        return prevCards.map((card) =>
          card.id === id ? { ...card, selectionStage: 'none' } : card
        );
      }

      const greenCards = prevCards.filter((card) =>
        ['green', 'blue', 'red'].includes(card.selectionStage)
      );
      const blueCards = prevCards.filter((card) =>
        ['blue', 'red'].includes(card.selectionStage)
      );

      if (clickedCard.selectionStage === 'none' && greenCards.length < 10) {
        return prevCards.map((card) =>
          card.id === id ? { ...card, selectionStage: 'green' } : card
        );
      }

      if (
        clickedCard.selectionStage === 'green' &&
        blueCards.length < 5
      ) {
        return prevCards.map((card) =>
          card.id === id ? { ...card, selectionStage: 'blue' } : card
        );
      }

      const redCards = prevCards.filter(
        (card) => card.selectionStage === 'red'
      );
      if (
        clickedCard.selectionStage === 'blue' &&
        redCards.length < 1
      ) {
        return prevCards.map((card) =>
          card.id === id ? { ...card, selectionStage: 'red' } : card
        );
      }

      return prevCards;
    });
  };

  const handleDownloadImage = async () => {
    const element = pageRef.current;
    if (!element) return;

    setCards((prev) => prev.map((card) => ({ ...card, flipped: false })));
    await new Promise((res) => setTimeout(res, 200));

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
    });

    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = "real-deal-cards.png";
    link.click();
  };

  if (greenCount === 10) {

    cards.sort

  }

  const handleReset = () => {
    setCards((prevCards) =>
      prevCards.map((card) => ({
        ...card,
        flipped: false,
        selectionStage: 'none',
      }))
    );
  };

  return (
    <>
      <div
        className="flex flex-col justify-center items-center min-h-screen w-full p-6 select-none"
      >

        <LayoutGroup>
          <div
            className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4
               w-full max-w-7xl"
            ref={pageRef}
          >
            {displayedCards.map(card => (
              <motion.div
                key={card.id}
                layout
                transition={{
                  layout: {
                    type: 'spring',
                    stiffness: 100,
                    damping: 30
                  }
                }}
              >
                <Card
                  card={card}
                  onCardClick={() => handleCardClick(card.id)}
                  showCategory={showCategories}
                />
              </motion.div>
            ))}
          </div>
        </LayoutGroup>



        <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-4 mt-8">
          {/* Left side buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleReset}
              className="border border-[#111827] transition text-red-600 hover:scale-105 font-bold py-2 px-4 rounded"
            >
              Reset
            </button>

            <button
              onClick={handleDownloadImage}
              className="border transition hover:scale-105 text-[#111827] font-bold py-2 px-4 rounded"
            >
              Export (PDF)
            </button>

            {selectionComplete && allSelected && (
                <button
                  onClick={() => setShowCategories((prev) => !prev)}
                  className="border transition hover:scale-105 text-[#111827] font-bold py-2 px-4 rounded"
                >
                  {showCategories ? 'Elrejt' : 'Kategóriák'}
                </button>
            )}
          </div>

          {/* Right side counters */}
          <div className='flex items-center'>
            <h2 className="text-xl font-bold m-3 text-green-600">Zöld: még {10 - greenCount}</h2>
            <h2 className="text-xl font-bold m-3 text-blue-600">Kék: még {5 - blueCount}</h2>
            <h2 className="text-xl font-bold m-3 text-red-600">Piros: még {1 - redCount}</h2>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
