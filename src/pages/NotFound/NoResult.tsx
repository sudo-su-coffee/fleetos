import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import { memo } from 'react';

const Container = styled(motion.div)`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  width: 100%;
  // background: linear-gradient(to bottom, #ffffff, #f8fafc);
`;

const ContentWrapper = styled(motion.div)`
  max-width: 400px;
  width: 100%;
  text-align: center;
  padding: 2rem;
  border-radius: 16px;
  background: white;
  // box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
`;

const IconWrapper = styled(motion.div)`
  width: 140px;
  height: 140px;
  margin: 0 auto 2rem;
  filter: drop-shadow(0 4px 12px rgba(5, 72, 125, 0.1));
`;

const Title = styled(motion.h2)`
  font-size: 24px;
  color: #05487d;
  margin-bottom: 1rem;
  font-weight: 600;
  letter-spacing: -0.5px;
`;

const Description = styled(motion.p)`
  font-size: 15px;
  color: #64748b;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const Button = styled(motion.button)`
  padding: 12px 32px;
  background: linear-gradient(135deg, #05487d 0%, #0a77d5 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 auto;
  box-shadow: 0 4px 12px rgba(5, 72, 125, 0.15);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(5, 72, 125, 0.25);
  }
`;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};
interface NoResultProps {
  showPrev?: boolean;
}

const NoResult = memo(({ showPrev = true }: NoResultProps): JSX.Element => {
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      <Container variants={containerVariants} initial="hidden" animate="visible">
        <ContentWrapper variants={itemVariants}>
          <IconWrapper variants={itemVariants}>
            <motion.svg
              viewBox="0 0 100 100"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <rect x="20" y="20" width="60" height="60" rx="4" fill="#f0f7ff" />

              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <rect x="30" y="35" width="25" height="3" rx="1" fill="#c5dcff" />
                <rect x="30" y="45" width="40" height="3" rx="1" fill="#c5dcff" />
                <rect x="30" y="55" width="30" height="3" rx="1" fill="#c5dcff" />
              </motion.g>

              <motion.rect
                x="25"
                y="30"
                width="50"
                height="2"
                fill="#0a77d5"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                  y: [30, 65, 30],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              <motion.circle
                cx="70"
                cy="65"
                r="15"
                stroke="#05487d"
                strokeWidth="3"
                fill="none"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              />

              <motion.line
                x1="80"
                y1="75"
                x2="90"
                y2="85"
                stroke="#05487d"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              />

              <motion.circle
                cx="70"
                cy="65"
                r="15"
                stroke="#05487d"
                strokeWidth="2"
                fill="none"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              <motion.g
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              >
                <circle cx="42" cy="90" r="2" fill="#05487d" />
                <circle cx="50" cy="90" r="2" fill="#05487d" />
                <circle cx="58" cy="90" r="2" fill="#05487d" />
              </motion.g>
            </motion.svg>
          </IconWrapper>

          <Title variants={itemVariants}>No Results Found</Title>

          <Description variants={itemVariants}>
            We couldn't find what you searched for.
            <br />
            Try Searching again.
          </Description>

          {
            showPrev &&
            <Button
            onClick={() => navigate(-1)}
            variants={itemVariants}
            whileHover={{
              scale: 1.02,
              boxShadow: '0 8px 24px rgba(5, 72, 125, 0.25)',
            }}
            whileTap={{
              scale: 0.98,
              boxShadow: '0 4px 12px rgba(5, 72, 125, 0.15)',
            }}
          >
            <motion.svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{
                x: [-2, 0, -2],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path d="M19 12H5M5 12L12 5M5 12L12 19" />
            </motion.svg>
            Return to Previous Page
          </Button>
          }
        </ContentWrapper>
      </Container>
    </AnimatePresence>
  );
});

NoResult.displayName = 'NoResult';

export default NoResult;
