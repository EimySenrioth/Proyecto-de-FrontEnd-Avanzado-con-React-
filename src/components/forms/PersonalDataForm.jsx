import React from 'react';
import { User, MapPin } from 'lucide-react';
import FormField from './FormField';

const PersonalDataForm = ({ register, errors }) => {
  return (
    <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
        <User className="w-5 h-5 mr-2 text-pink-600" />
        Datos Personales
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <FormField
          label="Nombre Completo"
          name="nombre"
          register={register}
          error={errors.nombre}
          placeholder="Ingrese su nombre completo"
          required
        />

        <FormField
          label="CURP"
          name="curp"
          register={register}
          error={errors.curp}
          placeholder="AAAA000000HBBBBBB00"
          required
          maxLength={18}
          style={{ textTransform: 'uppercase' }}
        />

        <FormField
          label="Fecha de Nacimiento"
          name="fechaNacimiento"
          type="date"
          register={register}
          error={errors.fechaNacimiento}
          required
        />

        <FormField
          label="Teléfono"
          name="telefono"
          register={register}
          error={errors.telefono}
          placeholder="5512345678"
          maxLength={10}
        />
      </div>

      <div className="mt-6">
        <FormField
          label="Dirección Completa"
          name="direccion"
          type="textarea"
          register={register}
          error={errors.direccion}
          placeholder="Calle, número, colonia, municipio, estado, código postal"
          required
          icon={MapPin}
          rows={3}
        />
      </div>
    </div>
  );
};

export default PersonalDataForm;