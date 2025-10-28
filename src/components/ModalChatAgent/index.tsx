import {
  RideGlIndeterminate,
  RideIconButton,
  RideTextField,
} from '@rimac-seguros/ride-system-components';

const ModalChatAgent = ({ onClose }: { onClose?: () => void }) => {
  return (
    <div className="w-[432px] fixed bottom-[94px] right-10 z-20 rounded-ride-sys-border-radius-container-large border-solid border-[1px] border-ride-sys-color-border-default overflow-hidden">
      <div className="bg-ride-sys-color-surface-default flex items-center border-solid border-b-[1px] border-b-ride-sys-color-border-default px-3 py-[6px] justify-between">
        <div>
          <p className="ride-sys-text-paragraph-medium-semibold-short">
            Lara - Agente IA
          </p>
          <p className="ride-sys-text-label-small-regular text-ride-sys-color-text-medium">
            Este contenido es generado por una IA
          </p>
        </div>
        <RideIconButton
          glyph={<RideGlIndeterminate />}
          variant="unfill"
          size="medium"
          onClick={() => onClose?.()}
        />
      </div>
      <div className="bg-ride-sys-color-surface-subtle h-[328px]"></div>
      <div className="bg-ride-sys-color-surface-subtle flex items-center justify-between py-2 px-3">
        <div className="w-[360px]">
          <RideTextField placeholder="Pregunta sobre..." />
        </div>
        <RideIconButton
          glyph={<RideGlIndeterminate />}
          variant="fill"
          size="medium"
        />
      </div>
    </div>
  );
};

export default ModalChatAgent;
