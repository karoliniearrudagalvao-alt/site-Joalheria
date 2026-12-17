import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
  aberto,
  titulo = 'Confirmar ação',
  mensagem,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  onConfirmar,
  onCancelar,
}) {
  if (!aberto) return null;

  return (
    <div className="modal-overlay" onClick={onCancelar} role="dialog" aria-modal="true" aria-label={titulo}>
      <div className="modal-conteudo modal-confirmacao" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-fechar" onClick={onCancelar} aria-label="Fechar">
          <X size={18} />
        </button>

        <div className="confirmacao-corpo">
          <div className="confirmacao-icone">
            <AlertTriangle size={28} />
          </div>
          <h2>{titulo}</h2>
          <p>{mensagem}</p>
          <div className="confirmacao-acoes">
            <button type="button" className="btn btn-cancelar" onClick={onCancelar}>
              {textoCancelar}
            </button>
            <button type="button" className="btn btn-excluir" onClick={onConfirmar}>
              {textoConfirmar}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
