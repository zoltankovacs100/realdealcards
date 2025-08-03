function Card({ card, onCardClick, showCategory }) {
  const { text, selectionStage, category } = card;

  let borderColor = '#1f2937'; // gray-900
  if (selectionStage === 'green') borderColor = '#22c55e'; // green-500
  if (selectionStage === 'blue') borderColor = '#3b82f6'; // blue-500
  if (selectionStage === 'red') borderColor = '#ef4444'; // red-500

  const getDotColor = (stage) => {
    if (stage === 'green') return '#22c55e';
    if (stage === 'blue') return '#3b82f6';
    if (stage === 'red') return '#ef4444';
    return 'transparent';
  };

  return (
    <div
      onClick={onCardClick}
      style={{
        border: `4px solid ${borderColor}`,
        transition: 'transform 0.2s, border-color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: selectionStage !== 'none' ? '0 0 0 4px rgba(0,0,0,0.05)' : 'none',
        borderRadius: '0.5rem',
        padding: '1rem',
        cursor: 'pointer',
        background: 'linear-gradient(to bottom, #aebab7, #8e9e9b)',
        color: '#ffffff',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'sans-serif',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      className="aspect-[3/2]"
    >
      {/* CATEGORY */}
      {showCategory && category && (
        <div style={{
          position: 'absolute',
          top: '0.5rem',
          left: '0.5rem',
          fontSize: '0.75rem',
          fontWeight: 'bold',
          color: '#ffffff'
        }}>
          {category}
        </div>
      )}

      {/* TEXT */}
      <div style={{
        textAlign: 'center',
        fontSize: '1.125rem',
        fontWeight: 600,
      }}>
        {text}
      </div>

      {/* STAGE DOTS */}
      {selectionStage !== 'none' && (
        <div style={{
          position: 'absolute',
          bottom: '0.5rem',
          left: '0.5rem',
          display: 'flex',
          gap: '0.25rem'
        }}>
          {['green', 'blue', 'red'].map(stage => {
            const shouldShow =
              (stage === 'green' && ['green', 'blue', 'red'].includes(selectionStage)) ||
              (stage === 'blue' && ['blue', 'red'].includes(selectionStage)) ||
              (stage === 'red' && selectionStage === 'red');

            return shouldShow ? (
              <div
                key={stage}
                style={{
                  width: '0.5rem',
                  height: '0.5rem',
                  borderRadius: '9999px',
                  backgroundColor: getDotColor(stage)
                }}
              />
            ) : null;
          })}
        </div>
      )}
    </div>
  );
}

export default Card;
