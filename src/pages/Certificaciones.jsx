import React, { useState } from 'react';
import { Award, Download, CheckCircle } from 'lucide-react';
import { certificationsData } from '../data/mockData';

export default function Certificaciones() {
  const [downloadedCode, setDownloadedCode] = useState(null);

  return (
    <div className="space-y-6">
      {downloadedCode && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          Certificado con código de verificación <span className="font-mono font-bold">{downloadedCode}</span> generado.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certificationsData.map((cert) => (
          <div key={cert.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-slate-400">Ficha: {cert.ficha}</span>
              <h3 className="text-base font-bold text-slate-900 mt-1">{cert.title}</h3>
              <p className="text-xs text-slate-500 mt-2">Intensidad: {cert.hours} horas</p>
              <p className="text-xs text-slate-500">Fecha: {cert.issueDate}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              {cert.status === 'Disponible' ? (
                <button
                  onClick={() => setDownloadedCode(cert.code)}
                  className="btn-primary w-full bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4" /> Descargar Certificado
                </button>
              ) : (
                <span className="block text-center text-xs font-semibold text-amber-700 bg-amber-50 py-2 rounded-lg">
                  {cert.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
