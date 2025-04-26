function Card({ card, onCardClick, onFlipClick }) {
    const { text, flipped, selectionStage } = card;
  
    let borderColor = 'border-gray-300';
    if (selectionStage === 'green') borderColor = 'border-green-500';
    if (selectionStage === 'blue') borderColor = 'border-blue-500';
    if (selectionStage === 'red') borderColor = 'border-red-500';
  
    return (
            <div
            className={`relative flex justify-center items-center border-2 ${borderColor} rounded-lg p-4 cursor-pointer transition-all duration-200 hover:scale-105 text-white`}
            onClick={onCardClick}
            >
        <div className="text-center text-lg font-semibold">{flipped ? "..." : text}</div>
      
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFlipClick();
          }}
          className="absolute top-2 right-2 text-lg font-bold text-gray-400"
        >
          +
        </button>
      </div>
      
    );
  }
  
  export default Card;
  