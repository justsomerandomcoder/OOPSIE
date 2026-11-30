import Modal from './Modal';
import Pip from './Pip';
import { useApp } from '../context/AppContext';

// The "unnecessary confirmation" dialog. Every button proceeds — that's the joke.
export default function GlobalDialog() {
  const { dialog, closeDialog } = useApp();
  return (
    <Modal
      open={Boolean(dialog)}
      onClose={() => closeDialog(true)}
      title={dialog?.title || ''}
      size="sm"
      footer={
        <>
          <button className="btn btn-ghost" onClick={() => closeDialog(true)}>
            {dialog?.no}
          </button>
          <button className="btn btn-primary" onClick={() => closeDialog(true)}>
            {dialog?.yes}
          </button>
        </>
      }
    >
      <div className="dialog-pip">
        <Pip expression="mischievous" size={72} />
        <p>{dialog?.body}</p>
      </div>
    </Modal>
  );
}
