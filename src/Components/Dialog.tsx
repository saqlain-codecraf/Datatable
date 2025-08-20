// components/AppModal.tsx
import { Modal, type ModalProps } from 'antd';

type AppModalProps = {
  isOpen: boolean;
  onClose: () => void;
} & ModalProps;

export const AppModal = ({
  isOpen,
  onClose,
  children,
  ...rest
}: AppModalProps) => {
  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      footer={null}
      centered
      {...rest}
    >
      {children}
    </Modal>
  );
};
