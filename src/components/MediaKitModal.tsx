import React, { useEffect, useRef, useState } from 'react';
import { VFL_LINKS } from '../data/jornadas';
import { SPONSOR_INVENTORY } from '../data/sponsors';
import { useModalA11y } from '../hooks/useModalA11y';

interface MediaKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MediaKitModal: React.FC<MediaKitModalProps> = ({ isOpen, onClose }) => {
  const [brandName, setBrandName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [interest, setInterest] = useState(SPONSOR_INVENTORY[0]);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    setBrandName('');
    setContactEmail('');
    setInterest(SPONSOR_INVENTORY[0]);
    setSubmitted(false);
    setCopied(false);
    onClose();
  };

  useModalA11y(isOpen, handleClose, modalRef);

  // Move focus cleanly to confirmation panel when form unmounts
  useEffect(() => {
    if (submitted) {
      confirmRef.current?.focus();
    }
  }, [submitted]);

  if (!isOpen) return null;

  const rawBrief = `Hola equipo comercial de la VFL, soy de ${brandName || 'mi marca'} (${contactEmail || 'contacto comercial'}). Nos interesa recibir el Media Kit y tarifas para: ${interest}.`;
  const whatsappBrief = encodeURIComponent(rawBrief);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(rawBrief).then(() => setCopied(true)).catch(() => {});
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mediakit-modal-title"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white text-[#191919] shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="vfl-dark bg-[#141418] text-white px-5 py-3.5 flex items-center justify-between gap-4">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#ff4d4d]">
              Alianzas Comerciales · VFL Temporada 2
            </span>
            <h2
              id="mediakit-modal-title"
              className="font-condensed text-2xl sm:text-3xl font-bold uppercase leading-none mt-0.5"
            >
              SOLICITAR MEDIA KIT Y TARIFAS
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar solicitud de Media Kit"
            className="shrink-0 min-h-[44px] min-w-[44px] bg-white/12 hover:bg-[#d20a0a] px-4 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors cursor-pointer"
          >
            Cerrar <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.05em] text-[#595959] mb-1.5">
              Inventario patrocinable disponible
            </h3>
            <ul className="space-y-1 text-xs sm:text-sm text-[#404040]">
              {SPONSOR_INVENTORY.map((slot) => (
                <li key={slot} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#d20a0a] font-bold">▪</span>
                  <span>{slot}</span>
                </li>
              ))}
            </ul>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-[#e5e5e5]">
              <div>
                <label htmlFor="vfl-brand" className="block text-xs font-semibold uppercase text-[#404040] mb-1">
                  Marca o Empresa
                </label>
                <input
                  id="vfl-brand"
                  type="text"
                  required
                  autoComplete="organization"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Ej. Tu Marca Venezuela"
                  className="w-full min-h-[44px] border border-[#767676] px-3 text-sm text-[#191919] focus-visible:outline-2 focus-visible:outline-[#d20a0a] focus:border-[#d20a0a]"
                />
              </div>

              <div>
                <label htmlFor="vfl-email" className="block text-xs font-semibold uppercase text-[#404040] mb-1">
                  Correo Corporativo o Teléfono
                </label>
                <input
                  id="vfl-email"
                  type="text"
                  required
                  autoComplete="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="mercadeo@empresa.com / +58 ..."
                  className="w-full min-h-[44px] border border-[#767676] px-3 text-sm text-[#191919] focus-visible:outline-2 focus-visible:outline-[#d20a0a] focus:border-[#d20a0a]"
                />
              </div>

              <div>
                <label htmlFor="vfl-interest" className="block text-xs font-semibold uppercase text-[#404040] mb-1">
                  Espacio de interés
                </label>
                <select
                  id="vfl-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full min-h-[44px] border border-[#767676] px-3 text-sm text-[#191919] bg-white focus-visible:outline-2 focus-visible:outline-[#d20a0a] focus:border-[#d20a0a]"
                >
                  {SPONSOR_INVENTORY.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-sm font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer"
              >
                Preparar solicitud comercial
              </button>
            </form>
          ) : (
            <div
              ref={confirmRef}
              tabIndex={-1}
              aria-live="polite"
              className="bg-[#f5f5f5] p-4 border-l-4 border-[#d20a0a] space-y-3 outline-none"
            >
              <p className="font-condensed text-lg font-bold uppercase text-[#191919]">
                Brief listo para enviar al equipo VFL
              </p>
              <p className="text-xs text-[#404040] leading-relaxed">
                Copia el brief o envíalo directamente al equipo oficial de{' '}
                <strong>@ligafreestylevenezuela</strong> con los datos de{' '}
                <strong>{brandName}</strong>.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="min-h-[44px] inline-flex items-center bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 transition-colors cursor-pointer"
                >
                  {copied ? 'Brief copiado ✓' : 'Copiar brief'}
                </button>
                <a
                  href={`https://wa.me/?text=${whatsappBrief}`}
                  target="_blank"
                  rel="noopener"
                  className="min-h-[44px] inline-flex items-center bg-[#191919] hover:bg-[#d20a0a] text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 transition-colors"
                >
                  Enviar por WhatsApp
                  <span className="sr-only"> (abre en nueva pestaña)</span>
                </a>
                <a
                  href={VFL_LINKS.instagram}
                  target="_blank"
                  rel="noopener"
                  className="min-h-[44px] inline-flex items-center border border-[#191919] text-[#191919] hover:bg-[#191919] hover:text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 transition-colors"
                >
                  DM @ligafreestylevenezuela
                  <span className="sr-only"> (abre en nueva pestaña)</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
