const AddIcon = ({title}: {title: string}) => {
  return (
    <div>   <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
    }}
  >
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 24,
        height: 24,
        background: '#e6f4ea',
        borderRadius: '50%',
        boxShadow: '0 2px 8px rgba(18,94,175,0.10)',
        marginRight: 2,
      }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          zIndex: 2,
          animation: 'addItemPopIn 0.5s cubic-bezier(.68,-0.55,.27,1.55)',
        }}
      >
        <circle cx="9" cy="9" r="9" fill="#4CAF50" />
        <path
          d="M9 5V13"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M5 9H13"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
     
    </span>
    <span
      style={{
        fontWeight: 600,
        fontSize: '14px',
        color: '#125EAF',
        animation: 'addItemTextSlideIn 0.5s cubic-bezier(.68,-0.55,.27,1.55)',
      }}
    >
      {title}
    </span>
  </span>
  <style>
    {`
      @keyframes addItemPopIn {
        0% { transform: scale(0.5) rotate(-20deg); opacity: 0; }
        60% { transform: scale(1.15) rotate(8deg); opacity: 1; }
        100% { transform: scale(1) rotate(0deg); opacity: 1; }
      }
      @keyframes addItemBadgeAppear {
        0% { transform: scale(0); opacity: 0; }
        60% { transform: scale(1.2); opacity: 1; }
        100% { transform: scale(1); opacity: 1; }
      }
      @keyframes addItemTextSlideIn {
        0% { opacity: 0; transform: translateY(10px);}
        100% { opacity: 1; transform: translateY(0);}
      }
    `}
  </style></div>
  )
}

export default AddIcon