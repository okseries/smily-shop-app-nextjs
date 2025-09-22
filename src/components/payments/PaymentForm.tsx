"use client";

import { useState } from 'react';
import { 
  MetodoPago, 
  EstadoPago,
  ProcesarPago,
  OrdenDetalle,
  LABELS_METODO_PAGO,
  LABELS_ESTADO_PAGO,
  ICONOS_METODO_PAGO,
  COLORES_ESTADO_PAGO,
  CreadorDatosPago
} from '@/interfaces';
import { useProcesarPago } from '@/services';

interface PaymentFormProps {
  orden: OrdenDetalle;
  onPagoCompletado?: (resultado: any) => void;
  onPagoFallido?: (error: string) => void;
}

export function PaymentForm({ orden, onPagoCompletado, onPagoFallido }: PaymentFormProps) {
  const [metodoPagoSeleccionado, setMetodoPagoSeleccionado] = useState<MetodoPago>('tarjeta');
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState(false);

  // Datos del formulario por método de pago
  const [datosTarjeta, setDatosTarjeta] = useState({
    numeroTarjeta: '',
    titular: '',
    fechaExpiracion: '',
    cvv: ''
  });
  
  const [datosPayPal, setDatosPayPal] = useState({
    email: '',
    descripcion: ''
  });

  const [datosTransferencia, setDatosTransferencia] = useState({
    banco: '',
    cuenta: '',
    referencia: '',
    concepto: ''
  });

  const [datosBizum, setDatosBizum] = useState({
    telefono: '',
    concepto: ''
  });

  const {
    procesarPago,
    crearDatosTarjeta,
    crearDatosPayPal,
    crearDatosTransferencia,
    crearDatosBizum,
    crearDatosEfectivo,
    crearDatosContraReembolso,
    requiereProcesamientoInmediato,
    esPagoDiferido,
    obtenerIconoMetodo
  } = useProcesarPago();

  const manejarEnvioPago = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcesando(true);
    setError(null);
    setExito(false);

    try {
      let datosPago: string | undefined;

      // Crear datos según el método seleccionado
      switch (metodoPagoSeleccionado) {
        case 'tarjeta':
          if (!datosTarjeta.numeroTarjeta || !datosTarjeta.titular) {
            throw new Error('Por favor, complete los datos de la tarjeta');
          }
          // Enmascarar número de tarjeta para almacenamiento
          const numeroEnmascarado = `**** **** **** ${datosTarjeta.numeroTarjeta.slice(-4)}`;
          datosPago = crearDatosTarjeta(numeroEnmascarado, datosTarjeta.titular, datosTarjeta.fechaExpiracion);
          break;

        case 'paypal':
          if (!datosPayPal.email) {
            throw new Error('Por favor, ingrese su email de PayPal');
          }
          datosPago = crearDatosPayPal(datosPayPal.email, undefined, datosPayPal.descripcion);
          break;

        case 'transferencia':
          if (!datosTransferencia.banco || !datosTransferencia.cuenta) {
            throw new Error('Por favor, complete los datos de transferencia');
          }
          datosPago = crearDatosTransferencia(
            datosTransferencia.banco,
            datosTransferencia.cuenta,
            datosTransferencia.referencia,
            datosTransferencia.concepto
          );
          break;

        case 'bizum':
          if (!datosBizum.telefono) {
            throw new Error('Por favor, ingrese su número de teléfono');
          }
          datosPago = crearDatosBizum(datosBizum.telefono, datosBizum.concepto);
          break;

        case 'efectivo':
          datosPago = crearDatosEfectivo('Tienda Online', undefined, 'Sistema automático');
          break;

        case 'contrareembolso':
          datosPago = crearDatosContraReembolso('Pago al recibir el pedido');
          break;
      }

      const payloadPago: ProcesarPago = {
        metodoPago: metodoPagoSeleccionado,
        monto: orden.total,
        datosPago
      };

      const resultado = await procesarPago(orden.id, payloadPago);

      if (resultado.pago.exitoTransaccion) {
        setExito(true);
        onPagoCompletado?.(resultado);
      } else {
        throw new Error(resultado.pago.mensajeResultado);
      }

    } catch (error: any) {
      const mensajeError = error.message || 'Error al procesar el pago';
      setError(mensajeError);
      onPagoFallido?.(mensajeError);
    } finally {
      setProcesando(false);
    }
  };

  const metodosDisponibles: MetodoPago[] = ['tarjeta', 'paypal', 'transferencia', 'bizum', 'efectivo', 'contrareembolso'];

  if (exito) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <div className="text-4xl mb-4">✅</div>
        <h2 className="text-xl font-semibold text-green-800 mb-2">¡Pago Procesado Exitosamente!</h2>
        <p className="text-green-600">Su orden ha sido procesada correctamente.</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Procesar Pago</h2>
      
      {/* Resumen de la orden */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h3 className="font-medium mb-2">Resumen de la Orden</h3>
        <div className="flex justify-between text-sm">
          <span>Orden #{orden.numeroOrden}</span>
          <span className="font-semibold">${orden.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Selección de método de pago */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Método de Pago
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {metodosDisponibles.map((metodo) => (
            <button
              key={metodo}
              type="button"
              onClick={() => setMetodoPagoSeleccionado(metodo)}
              className={`p-3 border rounded-lg text-sm font-medium transition-colors ${
                metodoPagoSeleccionado === metodo
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="text-xl mb-1">{obtenerIconoMetodo(metodo)}</div>
              {LABELS_METODO_PAGO[metodo]}
            </button>
          ))}
        </div>
      </div>

      {/* Formulario específico por método */}
      <form onSubmit={manejarEnvioPago}>
        {metodoPagoSeleccionado === 'tarjeta' && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de Tarjeta
              </label>
              <input
                type="text"
                value={datosTarjeta.numeroTarjeta}
                onChange={(e) => setDatosTarjeta({...datosTarjeta, numeroTarjeta: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Titular de la Tarjeta
              </label>
              <input
                type="text"
                value={datosTarjeta.titular}
                onChange={(e) => setDatosTarjeta({...datosTarjeta, titular: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="Juan Pérez"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Expiración
                </label>
                <input
                  type="text"
                  value={datosTarjeta.fechaExpiracion}
                  onChange={(e) => setDatosTarjeta({...datosTarjeta, fechaExpiracion: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVV
                </label>
                <input
                  type="text"
                  value={datosTarjeta.cvv}
                  onChange={(e) => setDatosTarjeta({...datosTarjeta, cvv: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>
          </div>
        )}

        {metodoPagoSeleccionado === 'paypal' && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email de PayPal
              </label>
              <input
                type="email"
                value={datosPayPal.email}
                onChange={(e) => setDatosPayPal({...datosPayPal, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="usuario@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción (Opcional)
              </label>
              <input
                type="text"
                value={datosPayPal.descripcion}
                onChange={(e) => setDatosPayPal({...datosPayPal, descripcion: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="Compra online tienda"
              />
            </div>
          </div>
        )}

        {metodoPagoSeleccionado === 'transferencia' && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Banco
              </label>
              <input
                type="text"
                value={datosTransferencia.banco}
                onChange={(e) => setDatosTransferencia({...datosTransferencia, banco: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="Banco Popular"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de Cuenta
              </label>
              <input
                type="text"
                value={datosTransferencia.cuenta}
                onChange={(e) => setDatosTransferencia({...datosTransferencia, cuenta: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="1234567890123456"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Concepto
              </label>
              <input
                type="text"
                value={datosTransferencia.concepto}
                onChange={(e) => setDatosTransferencia({...datosTransferencia, concepto: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="Pago orden online"
              />
            </div>
          </div>
        )}

        {metodoPagoSeleccionado === 'bizum' && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de Teléfono
              </label>
              <input
                type="tel"
                value={datosBizum.telefono}
                onChange={(e) => setDatosBizum({...datosBizum, telefono: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="+34123456789"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Concepto (Opcional)
              </label>
              <input
                type="text"
                value={datosBizum.concepto}
                onChange={(e) => setDatosBizum({...datosBizum, concepto: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                placeholder="Compra online"
              />
            </div>
          </div>
        )}

        {(metodoPagoSeleccionado === 'efectivo' || metodoPagoSeleccionado === 'contrareembolso') && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="text-2xl mr-3">{obtenerIconoMetodo(metodoPagoSeleccionado)}</div>
              <div>
                <h4 className="font-medium text-blue-800">
                  {LABELS_METODO_PAGO[metodoPagoSeleccionado]}
                </h4>
                <p className="text-sm text-blue-600">
                  {metodoPagoSeleccionado === 'efectivo' 
                    ? 'Su orden será marcada como pendiente hasta confirmar el pago en efectivo.'
                    : 'Podrá pagar al recibir su pedido.'
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Mostrar errores */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="text-red-800 text-sm">
              <strong>Error:</strong> {error}
            </div>
          </div>
        )}

        {/* Botón de envío */}
        <button
          type="submit"
          disabled={procesando}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            procesando
              ? 'bg-gray-400 cursor-not-allowed text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {procesando ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Procesando...
            </div>
          ) : (
            `${requiereProcesamientoInmediato(metodoPagoSeleccionado) ? 'Pagar' : 'Confirmar Orden'} $${orden.total.toFixed(2)}`
          )}
        </button>

        {/* Información adicional */}
        {esPagoDiferido(metodoPagoSeleccionado) && (
          <div className="mt-4 text-center text-sm text-gray-600">
            <p>Su orden será confirmada y procesada una vez que complete el pago.</p>
          </div>
        )}
      </form>
    </div>
  );
}