import { useState } from 'react';
import Card from './components/Card'; // Make sure you created Card.jsx!
import cardTexts from './assets/cardTexts';
import jsPDF from 'jspdf';
import 'jspdf-autotable'; // needed if you want fancy tables, but plain text is fine too



// Function to generate 80 cards
const generateCards = () => {
  return cardTexts.map((text, index) => ({
    id: index,
    text: text,
    className:"justify-center",         // 👈 now we use the real text!
    flipped: false,
    selectionStage: 'none',
  }));
};



function App() {
  

  const [cards, setCards] = useState(generateCards());

  const handleCardClick = (id) => {
    setCards(prevCards => {
      const clickedCard = prevCards.find(card => card.id === id);
  
      if (!clickedCard) return prevCards; // just safety
  
      // If clicked on RED card -> unselect it
      if (clickedCard.selectionStage === 'red') {
        return prevCards.map(card =>
          card.id === id ? { ...card, selectionStage: 'none' } : card
        );
      }
  
      // Count how many cards are in each stage
      const greenCards = prevCards.filter(card => card.selectionStage === 'green');
      const blueCards = prevCards.filter(card => card.selectionStage === 'blue');
  
      // No selection yet or still in green phase
      if (clickedCard.selectionStage === 'none') {
        if (greenCards.length < 10) {
          // Select it as green
          return prevCards.map(card =>
            card.id === id ? { ...card, selectionStage: 'green' } : card
          );
        }
      }
  
      // If clicking a GREEN card
      if (clickedCard.selectionStage === 'green') {
        if (blueCards.length < 5) {
          // Upgrade to blue
          return prevCards.map(card =>
            card.id === id ? { ...card, selectionStage: 'blue' } : card
          );
        }
      }
  
      // If clicking a BLUE card
      if (clickedCard.selectionStage === 'blue') {
        const redCards = prevCards.filter(card => card.selectionStage === 'red');
        if (redCards.length < 1) {
          // Upgrade to red
          return prevCards.map(card =>
            card.id === id ? { ...card, selectionStage: 'red' } : card
          );
        }
      }
  
      return prevCards;
    });
  };

  const handleExportPDF = () => {
    const pdf = new jsPDF();
  
    // Filter selected cards
    const redCards = cards.filter(card => card.selectionStage === 'red');
    const blueCards = cards.filter(card => card.selectionStage === 'blue');
    const greenCards = cards.filter(card => card.selectionStage === 'green');
  
    // Combine them by priority
    const orderedCards = [...redCards, ...blueCards, ...greenCards];
  
    // Title
    pdf.setFontSize(18);
    pdf.text('Read Deal Prioritások', 14, 22);
  
    pdf.setFontSize(12);
  
    // List the selected cards
    orderedCards.forEach((card, index) => {
      pdf.text(`${index + 1}. ${card.text}`, 14, 32 + (index * 10));
    });
  
    // Save the PDF
    pdf.save('realdealcards.pdf');
  };
  
  const handleReset = () => {
    setCards(prevCards =>
      prevCards.map(card => ({
        ...card,
        flipped: false,
        selectionStage: 'none',
      }))
    );
  };
  

  const handleFlipClick = (id) => {
    console.log("Flip clicked:", id);

    // Flip the card
    setCards(prevCards =>
      prevCards.map(card =>
        card.id === id ? { ...card, flipped: !card.flipped } : card
      )
    );
  };

  return (
    <>
    <div className="flex flex-col justify-center items-center min-h-screen w-full bg-gray-900 p-6 select-none">
      <h1 className="text-3xl font-bold mb-8 text-gray-50">Real Deal Cards</h1>
  
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 w-full max-w-7xl">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onCardClick={() => handleCardClick(card.id)}
            onFlipClick={() => handleFlipClick(card.id)}
          />
        ))}
      </div>
      
      <div className="flex justify-center gap-4 mt-8">

<button
    onClick={handleReset}
    className="border border-white transition text-red-600 hover:scale-105 font-bold py-2 px-4 rounded"
  >
    Reset
  </button>

  <button
    onClick={handleExportPDF}
    className="border transition hover:scale-105 text-white font-bold py-2 px-4 rounded"
  >
    Export (PDF)
  </button>
</div>


    </div>


</>
  );
}  

export default App;
