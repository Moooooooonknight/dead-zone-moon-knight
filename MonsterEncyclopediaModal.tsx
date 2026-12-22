import React from 'react';

type MonsterEncyclopediaModalProps = {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
};

export const MonsterEncyclopediaModal: React.FC<MonsterEncyclopediaModalProps> = ({
  isOpen = false,
}) => {
  if (!isOpen) return null;
  return null;
};

export default MonsterEncyclopediaModal;
